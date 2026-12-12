
import React, { useState, useEffect } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useNavigate } from 'react-router-dom';
import './AddExpense.css';

const AddExpense = () => {
    const navigate = useNavigate();
    const userId = localStorage.getItem('userId');

    const [formData, setFormData] = useState({
        ExpenseDate: '',
        ExpenseItem: '',
        ExpenseCost: '',
    });

    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!userId) {
            navigate('/login', { replace: true });
        }
    }, [userId, navigate]);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!userId) {
            toast.error('Please login first');
            navigate('/login');
            return;
        }

        const cost = Number(formData.ExpenseCost);

        if (!Number.isFinite(cost) || cost <= 0) {
            toast.error('Please enter a valid expense amount');
            return;
        }

        setLoading(true);

        try {
            const response = await fetch(
                'http://127.0.0.1:8000/api/add_expenses/',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        ...formData,
                        ExpenseCost: cost,
                        UserId: userId
                    })
                }
            );

            const responseText = await response.text();

            let data = {};

            try {
                data = responseText
                    ? JSON.parse(responseText)
                    : {};
            } catch {
                data = {
                    message: 'Server returned an invalid response'
                };
            }

            if (!response.ok) {
                console.error('API error:', data);

                toast.error(
                    data.message ||
                    data.error ||
                    'Failed to add expense'
                );
                return;
            }

            toast.success('Expense added successfully!');

            setFormData({
                ExpenseDate: '',
                ExpenseItem: '',
                ExpenseCost: '',
            });

            setTimeout(() => {
                navigate('/dashboard');
            }, 1500);

        } catch (error) {
            console.error('Fetch error:', error);

            toast.error(
                'Server connection failed. Check Django server.'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="add-expense-page">

            <ToastContainer position="top-right" />

            <div className="add-expense-wrapper">

                <div className="add-expense-heading text-center">

                    <div className="add-expense-icon">
                        <i className="fas fa-wallet"></i>
                    </div>

                    <h2>Add New Expense</h2>

                    <p>
                        Record your spending and keep your finances organized.
                    </p>

                </div>

                <form
                    className="add-expense-card"
                    onSubmit={handleSubmit}
                >

                    <div className="expense-form-title">
                        <h5>
                            <i className="fas fa-file-invoice-dollar me-2"></i>
                            Expense Details
                        </h5>
                        <span>Enter your expense information below</span>
                    </div>

                    <div className="mb-4">
                        <label className="form-label">
                            Expense Date
                        </label>

                        <div className="input-group expense-input">
                            <span className="input-group-text">
                                <i className="fas fa-calendar-alt"></i>
                            </span>

                            <input
                                type="date"
                                name="ExpenseDate"
                                className="form-control"
                                value={formData.ExpenseDate}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    <div className="mb-4">
                        <label className="form-label">
                            Expense Item
                        </label>

                        <div className="input-group expense-input">
                            <span className="input-group-text">
                                <i className="fas fa-shopping-bag"></i>
                            </span>

                            <input
                                type="text"
                                name="ExpenseItem"
                                className="form-control"
                                placeholder="e.g. Food, Shopping, Travel"
                                value={formData.ExpenseItem}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    <div className="mb-4">
                        <label className="form-label">
                            Expense Cost (₹)
                        </label>

                        <div className="input-group expense-input">
                            <span className="input-group-text">
                                <i className="fas fa-indian-rupee-sign"></i>
                            </span>

                            <input
                                type="number"
                                name="ExpenseCost"
                                className="form-control"
                                placeholder="Enter expense amount"
                                min="0.01"
                                step="0.01"
                                value={formData.ExpenseCost}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="btn add-expense-btn w-100"
                        disabled={loading}
                    >
                        {loading ? (
                            <>
                                <span className="spinner-border spinner-border-sm me-2"></span>
                                Adding Expense...
                            </>
                        ) : (
                            <>
                                <i className="fas fa-plus-circle me-2"></i>
                                Add Expense
                            </>
                        )}
                    </button>

                    <div className="expense-form-footer">
                        <i className="fas fa-shield-alt me-2"></i>
                        Your expense information is securely recorded.
                    </div>

                </form>

            </div>
        </div>
    );
};

export default AddExpense;
