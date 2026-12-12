
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './ExpenseReport.css';

const ExpenseReport = () => {

    const navigate = useNavigate();
    const userId = localStorage.getItem('userId');

    const [fromDate, setFromDate] = useState('');
    const [toDate, setToDate] = useState('');

    const [expenses, setExpenses] = useState([]);
    const [grandTotal, setGrandTotal] = useState(0);

    const [loading, setLoading] = useState(false);
    const [searched, setSearched] = useState(false);

    // Date Format: DD-MM-YYYY
    const formatDate = (date) => {
        if (!date) return '';

        const [year, month, day] = date.split('-');
        return `${day}-${month}-${year}`;
    };

    // Authentication
    useEffect(() => {
        if (!userId) {
            navigate('/login', { replace: true });
        }
    }, [userId, navigate]);

    // Search Expense
    const handleSubmit = async (e) => {

        e.preventDefault();

        if (!userId) {
            toast.error('Please login first');
            navigate('/login');
            return;
        }

        if (fromDate > toDate) {
            toast.error('From date cannot be greater than To date');
            return;
        }

        setLoading(true);
        setExpenses([]);
        setGrandTotal(0);
        setSearched(true);

        try {

            const response = await fetch(
                `http://127.0.0.1:8000/api/search_expense/${userId}/?from=${encodeURIComponent(fromDate)}&to=${encodeURIComponent(toDate)}`
            );

            const responseText = await response.text();

            let data;

            try {
                data = JSON.parse(responseText);
            } catch {
                throw new Error('Invalid server response. Check Django terminal.');
            }

            if (!response.ok) {
                throw new Error(data.message || 'Failed to fetch expenses');
            }

            setExpenses(data.expenses || []);
            setGrandTotal(Number(data.total) || 0);

            if (!data.expenses || data.expenses.length === 0) {
                toast.info('No expenses found');
            } else {
                toast.success('Report generated successfully');
            }

        } catch (error) {

            console.error(error);
            toast.error(error.message || 'Something went wrong');

        } finally {
            setLoading(false);
        }
    };

    const resetFilters = () => {
        setFromDate('');
        setToDate('');
        setExpenses([]);
        setGrandTotal(0);
        setSearched(false);
    };

    return (

        <div className="expense-report-page">

            <ToastContainer position="top-right" autoClose={2500} />

            <div className="container-fluid px-lg-4 py-4">

                {/* Page Header */}
                <div className="expense-page-header mb-4">

                    <div className="d-flex align-items-center gap-3">

                        <div className="expense-header-icon">
                            <i className="fas fa-chart-line"></i>
                        </div>

                        <div>
                            <h3 className="mb-1">Expense Report</h3>
                            <p className="mb-0">
                                Track and analyze your expenses
                            </p>
                        </div>

                    </div>

                    <div className="report-label">
                        <i className="fas fa-file-invoice me-2"></i>
                        Financial Report
                    </div>

                </div>


                {/* Date Filter Card */}
                <div className="expense-filter-card mb-4">

                    <div className="filter-heading mb-3">

                        <div>
                            <h5 className="mb-1">
                                <i className="fas fa-filter me-2"></i>
                                Filter Expenses
                            </h5>

                            <small>Select a date range to generate your report</small>
                        </div>

                    </div>

                    <form onSubmit={handleSubmit}>

                        <div className="row g-3 align-items-end">

                            <div className="col-lg-4 col-md-5">

                                <label className="expense-label">
                                    From Date
                                </label>

                                <div className="input-group expense-input-group">

                                    <span className="input-group-text">
                                        <i className="fas fa-calendar-alt"></i>
                                    </span>

                                    <input
                                        type="date"
                                        className="form-control"
                                        value={fromDate}
                                        onChange={(e) => setFromDate(e.target.value)}
                                        required
                                    />

                                </div>

                            </div>


                            <div className="col-lg-4 col-md-5">

                                <label className="expense-label">
                                    To Date
                                </label>

                                <div className="input-group expense-input-group">

                                    <span className="input-group-text">
                                        <i className="fas fa-calendar-check"></i>
                                    </span>

                                    <input
                                        type="date"
                                        className="form-control"
                                        value={toDate}
                                        min={fromDate || undefined}
                                        onChange={(e) => setToDate(e.target.value)}
                                        required
                                    />

                                </div>

                            </div>


                            <div className="col-lg-2 col-md-6">

                                <button
                                    type="submit"
                                    className="btn expense-search-btn w-100"
                                    disabled={loading}
                                >

                                    {loading ? (
                                        <>
                                            <span className="spinner-border spinner-border-sm me-2"></span>
                                            Searching
                                        </>
                                    ) : (
                                        <>
                                            <i className="fas fa-search me-2"></i>
                                            Search
                                        </>
                                    )}

                                </button>

                            </div>


                            <div className="col-lg-2 col-md-6">

                                <button
                                    type="button"
                                    className="btn expense-reset-btn w-100"
                                    onClick={resetFilters}
                                    disabled={loading}
                                >
                                    <i className="fas fa-redo-alt me-2"></i>
                                    Reset
                                </button>

                            </div>

                        </div>

                    </form>

                </div>


                {/* Summary Cards */}
                <div className="row g-3 mb-4">

                    <div className="col-lg-6 col-md-6">

                        <div className="expense-summary-card total-card">

                            <div className="summary-content">

                                <span className="summary-title">
                                    Grand Total
                                </span>

                                <h3>
                                    ₹ {grandTotal.toLocaleString('en-IN')}
                                </h3>

                                <small>
                                    Total amount spent
                                </small>

                            </div>

                            <div className="summary-icon">
                                <i className="fas fa-wallet"></i>
                            </div>

                        </div>

                    </div>


                    <div className="col-lg-6 col-md-6">

                        <div className="expense-summary-card count-card">

                            <div className="summary-content">

                                <span className="summary-title">
                                    Total Expenses
                                </span>

                                <h3>
                                    {expenses.length}
                                </h3>

                                <small>
                                    Number of transactions
                                </small>

                            </div>

                            <div className="summary-icon">
                                <i className="fas fa-receipt"></i>
                            </div>

                        </div>

                    </div>

                </div>


                {/* Expense Table */}
                <div className="expense-table-card">

                    <div className="expense-table-header">

                        <div>
                            <h5 className="mb-1">
                                <i className="fas fa-list-ul me-2"></i>
                                Expense Details
                            </h5>

                            <small>Complete transaction history for selected dates</small>
                        </div>

                        <span className="expense-count-badge">
                            {expenses.length} Records
                        </span>

                    </div>


                    <div className="table-responsive">

                        <table className="table expense-custom-table mb-0">

                            <thead>
                                <tr>
                                    <th>#</th>
                                    <th>Date</th>
                                    <th>Expense Item</th>
                                    <th className="text-end">Cost (₹)</th>
                                </tr>
                            </thead>


                            <tbody>

                                {loading ? (

                                    <tr>
                                        <td colSpan="4" className="text-center py-5">

                                            <div className="spinner-border text-primary mb-2"></div>

                                            <p className="mb-0 text-muted">
                                                Loading expense records...
                                            </p>

                                        </td>
                                    </tr>

                                ) : expenses.length > 0 ? (

                                    expenses.map((expense, index) => (

                                        <tr key={expense.id || index}>

                                            <td>
                                                <span className="expense-row-number">
                                                    {index + 1}
                                                </span>
                                            </td>

                                            <td>
                                                <div className="expense-date">
                                                    <i className="far fa-calendar-alt me-2"></i>
                                                    {formatDate(expense.ExpenseDate)}
                                                </div>
                                            </td>

                                            <td>
                                                <div className="expense-item-name">
                                                    {expense.ExpenseItem}
                                                </div>
                                            </td>

                                            <td className="text-end">
                                                <span className="expense-amount">
                                                    ₹ {Number(expense.ExpenseCost).toLocaleString('en-IN')}
                                                </span>
                                            </td>

                                        </tr>

                                    ))

                                ) : (

                                    <tr>
                                        <td colSpan="4" className="text-center py-5">

                                            <div className="expense-empty-icon">
                                                <i className="fas fa-receipt"></i>
                                            </div>

                                            <h6 className="mt-3">
                                                {searched
                                                    ? 'No Expenses Found'
                                                    : 'No Report Generated Yet'
                                                }
                                            </h6>

                                            <p className="text-muted mb-0">
                                                {searched
                                                    ? 'Try selecting another date range.'
                                                    : 'Select your date range and click Search.'
                                                }
                                            </p>

                                        </td>
                                    </tr>

                                )}

                            </tbody>

                        </table>

                    </div>


                    {/* Table Footer */}
                    {expenses.length > 0 && !loading && (

                        <div className="expense-table-footer">

                            <span>
                                Showing {expenses.length} transactions
                            </span>

                            <strong>
                                Total: ₹ {grandTotal.toLocaleString('en-IN')}
                            </strong>

                        </div>

                    )}

                </div>

            </div>

        </div>

    );
};

export default ExpenseReport;
