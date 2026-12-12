
import React, { useEffect, useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { FaTasks, FaEdit, FaTrash } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import './ManageExp.css';

const ManageExp = () => {

    const navigate = useNavigate();

    const [expenses, setExpenses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editExpenses, setEditExpenses] = useState(null);

    const userId = localStorage.getItem('userId');

    // Date Format: DD-MM-YYYY
    const formatDate = (date) => {
        if (!date) return '';

        const [year, month, day] = date.split('-');
        return `${day}-${month}-${year}`;
    };

    // Fetch expenses when component loads
    useEffect(() => {

        if (!userId) {
            navigate('/login');
            return;
        }

        FetchExpenses(userId);

    }, [userId, navigate]);

    // Fetch Expenses API
    const FetchExpenses = async (userId) => {

        try {
            setLoading(true);

            const response = await fetch(
                `http://127.0.0.1:8000/api/manageExp/${userId}/`
            );

            if (!response.ok) {
                throw new Error('Failed to fetch expenses');
            }

            const data = await response.json();

            setExpenses(
                Array.isArray(data) ? data : data.results ?? []
            );

        } catch (error) {

            console.error(error);
            toast.error('Unable to fetch expenses');

        } finally {

            setLoading(false);

        }
    };

    // Open Edit Modal
    const handleEdit = (expense) => {
        setEditExpenses({ ...expense });
    };

    // Handle Input Changes
    const handleChange = (e) => {

        const { name, value } = e.target;

        setEditExpenses({
            ...editExpenses,
            [name]: value
        });

    };

    // Update Expense API
    const handleUpdate = async () => {

        if (!editExpenses) return;

        try {

            const response = await fetch(
                `http://127.0.0.1:8000/api/update_expense/${editExpenses.id}/`,
                {
                    method: 'PUT',

                    headers: {
                        'Content-Type': 'application/json'
                    },

                    body: JSON.stringify(editExpenses)
                }
            );

            if (!response.ok) {
                throw new Error('Failed to update expense');
            }

            toast.success('Expense Updated Successfully!');

            setEditExpenses(null);

            // Refresh Expense List
            await FetchExpenses(userId);

        } catch (error) {

            console.error('Update Error:', error);

            toast.error('Something went wrong!');

        }

    };

    // Delete Expense API
    const handleDelete = async (expenseId) => {

        if (!window.confirm('Are you sure you want to delete this expense?')) {
            return;
        }

        try {

            const response = await fetch(
                `http://127.0.0.1:8000/api/delete_expense/${expenseId}/`,
                {
                    method: 'DELETE',
                }
            );

            if (response.status === 200) {
                toast.success('Expense deleted successfully!');
                FetchExpenses(userId);
            }
            else {
                toast.error('Failed to delete expense');
            }

        } catch (error) {
            console.error('Error deleting expense:', error);
            toast.error('Something went wrong');
        }
    };

    return (

        <div className="manage-exp-page">

            <ToastContainer position="top-right" />

            <div className="container">

                {/* Page Heading */}

                <div className="manage-exp-heading">

                    <div className="manage-exp-heading-icon">
                        <FaTasks />
                    </div>

                    <h2>Manage Expenses</h2>

                    <p>
                        View, edit, and manage all your daily expenses
                    </p>

                </div>

                {/* Expense Table */}

                <div className="manage-exp-card">

                    <div className="manage-exp-card-header">

                        <div>
                            <h5>
                                <FaTasks className="me-2" />
                                Expense Records
                            </h5>

                            <span>
                                Your personal expense history
                            </span>
                        </div>

                        <div className="manage-exp-count">
                            {expenses.length} Records
                        </div>

                    </div>

                    <div className="table-responsive">

                        <table className="table manage-exp-table align-middle mb-0">

                            <thead>
                                <tr>
                                    <th>#</th>
                                    <th>Date</th>
                                    <th>Expense Item</th>
                                    <th>Cost (₹)</th>
                                    <th className="text-center">Action</th>
                                </tr>
                            </thead>

                            <tbody>

                                {loading ? (

                                    <tr>
                                        <td colSpan="5" className="manage-exp-message">
                                            <div className="spinner-border text-primary me-2"></div>
                                            Loading expenses...
                                        </td>
                                    </tr>

                                ) : expenses.length > 0 ? (

                                    expenses.map((expense, index) => (

                                        <tr key={expense.id}>

                                            <td className="expense-index">
                                                {index + 1}
                                            </td>

                                            <td>
                                                <span className="expense-date">
                                                    <i className="far fa-calendar-alt me-2"></i>
                                                    {formatDate(expense.ExpenseDate)}
                                                </span>
                                            </td>

                                            <td className="expense-item">
                                                {expense.ExpenseItem}
                                            </td>

                                            <td>
                                                <span className="expense-cost">
                                                    ₹ {expense.ExpenseCost}
                                                </span>
                                            </td>

                                            <td className="text-center">

                                                <button
                                                    className="btn expense-edit-btn me-2"
                                                    onClick={() => handleEdit(expense)}
                                                >
                                                    <FaEdit className="me-1" />
                                                    Edit
                                                </button>

                                                <button
                                                    className="btn expense-delete-btn"
                                                    onClick={() => handleDelete(expense.id)}
                                                >
                                                    <FaTrash className="me-1" />
                                                    Delete
                                                </button>

                                            </td>

                                        </tr>

                                    ))

                                ) : (

                                    <tr>
                                        <td colSpan="5" className="manage-exp-message">
                                            <i className="fas fa-receipt empty-exp-icon"></i>
                                            <h6>No Expenses Found</h6>
                                            <p>Your expense records will appear here.</p>
                                        </td>
                                    </tr>

                                )}

                            </tbody>

                        </table>

                    </div>

                </div>

            </div>

            {/* Edit Expense Modal */}

            {editExpenses && (

                <div
                    className="modal show d-block manage-exp-modal"
                    tabIndex="-1"
                >

                    <div className="modal-dialog modal-dialog-centered">

                        <div className="modal-content">

                            <div className="modal-header">

                                <h5 className="modal-title">
                                    <FaEdit className="me-2" />
                                    Edit Expense
                                </h5>

                                <button
                                    type="button"
                                    className="btn-close btn-close-white"
                                    onClick={() => setEditExpenses(null)}
                                />

                            </div>

                            <div className="modal-body">

                                {/* Expense Date */}

                                <div className="mb-3">

                                    <label className="form-label">
                                        Expense Date
                                    </label>

                                    <input
                                        type="date"
                                        name="ExpenseDate"
                                        className="form-control"
                                        value={editExpenses.ExpenseDate ?? ''}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>

                                {/* Expense Item */}

                                <div className="mb-3">

                                    <label className="form-label">
                                        Expense Item
                                    </label>

                                    <input
                                        type="text"
                                        name="ExpenseItem"
                                        className="form-control"
                                        placeholder="Enter expense item"
                                        value={editExpenses.ExpenseItem ?? ''}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>

                                {/* Expense Cost */}

                                <div className="mb-3">

                                    <label className="form-label">
                                        Expense Cost (₹)
                                    </label>

                                    <input
                                        type="number"
                                        name="ExpenseCost"
                                        className="form-control"
                                        placeholder="Enter expense amount"
                                        min="0.01"
                                        step="0.01"
                                        value={editExpenses.ExpenseCost ?? ''}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>

                            </div>

                            <div className="modal-footer">

                                <button
                                    type="button"
                                    className="btn modal-save-btn"
                                    onClick={handleUpdate}
                                >
                                    <FaEdit className="me-2" />
                                    Save Changes
                                </button>

                                <button
                                    type="button"
                                    className="btn modal-close-btn"
                                    onClick={() => setEditExpenses(null)}
                                >
                                    Close
                                </button>

                            </div>

                        </div>

                    </div>

                </div>

            )}

        </div>

    );

};

export default ManageExp;
