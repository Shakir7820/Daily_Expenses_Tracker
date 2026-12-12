
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

const Dashboard = () => {

    const navigate = useNavigate();

    const userName = localStorage.getItem("userName");
    const userId = localStorage.getItem("userId");

    const [expenses, setExpenses] = useState([]);
    const [loading, setLoading] = useState(true);

    // Date Format
    const formatDate = (date) => {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");

        return `${year}-${month}-${day}`;
    };

    const today = new Date();
    const todayDate = formatDate(today);

    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    const yesterdayDate = formatDate(yesterday);

    // Fetch User Expenses
    useEffect(() => {

        if (!userId) {
            navigate("/login");
            return;
        }

        const fetchExpenses = async () => {

            try {

                const response = await fetch(
                    `http://127.0.0.1:8000/api/manageExp/${userId}/`
                );

                if (!response.ok) {
                    throw new Error("Unable to fetch expenses");
                }

                const data = await response.json();

                setExpenses(Array.isArray(data) ? data : []);

            } catch (error) {

                console.error("Expense Error:", error);

            } finally {

                setLoading(false);

            }
        };

        fetchExpenses();

    }, [userId, navigate]);

    // Calculate Total Expenses
    const getTotal = (filterFunction) => {

        return expenses.reduce((total, expense) => {

            const expenseDate = String(expense.ExpenseDate).slice(0, 10);

            if (filterFunction(expenseDate)) {
                return total + Number(expense.ExpenseCost || 0);
            }

            return total;

        }, 0);
    };

    // Today Expense
    const todayExpense = getTotal(
        date => date === todayDate
    );

    // Yesterday Expense
    const yesterdayExpense = getTotal(
        date => date === yesterdayDate
    );

    // Last 7 Days
    const last7Date = new Date(today);
    last7Date.setDate(last7Date.getDate() - 6);

    const last7Expense = getTotal(
        date => date >= formatDate(last7Date) && date <= todayDate
    );

    // Last 30 Days
    const last30Date = new Date(today);
    last30Date.setDate(last30Date.getDate() - 29);

    const last30Expense = getTotal(
        date => date >= formatDate(last30Date) && date <= todayDate
    );

    // Current Year
    const currentYearExpense = getTotal(
        date => date.startsWith(String(today.getFullYear()))
    );

    // Total Expense
    const totalExpense = getTotal(() => true);

    // Dashboard Cards
    const summaryCards = [
        {
            title: "Today's Expenses",
            amount: todayExpense,
            icon: "fas fa-chart-line",
            description: "Your total spending today."
        },
        {
            title: "Yesterday's Expenses",
            amount: yesterdayExpense,
            icon: "fas fa-wallet",
            description: "Your total spending yesterday."
        },
        {
            title: "Last 7 Days",
            amount: last7Expense,
            icon: "fas fa-chart-pie",
            description: "Your spending over the last 7 days."
        },
        {
            title: "Last 30 Days",
            amount: last30Expense,
            icon: "fas fa-calendar-alt",
            description: "Your spending over the last 30 days."
        },
        {
            title: "Current Year",
            amount: currentYearExpense,
            icon: "fas fa-chart-bar",
            description: "Your total spending this year."
        },
        {
            title: "Total Expense",
            amount: totalExpense,
            icon: "fas fa-wallet",
            description: "Your overall expenses."
        }
    ];

    return (

        <div className="dashboard-page">

            <div className="container">

                {/* Welcome Section */}

                <div className="dashboard-welcome-card">

                    <div className="dashboard-welcome-icon">
                        <i className="fas fa-user-circle"></i>
                    </div>

                    <div className="dashboard-welcome-content">

                        <span className="dashboard-greeting">
                            PERSONAL FINANCE DASHBOARD
                        </span>

                        <h2>
                            Welcome, <span>{userName}</span>!
                        </h2>

                        <p>
                            Here's your expense overview.
                            Manage your daily spending and stay
                            in control of your finances.
                        </p>

                    </div>

                    <div className="dashboard-welcome-decoration">
                        <i className="fas fa-wallet"></i>
                    </div>

                </div>

                {/* Expense Summary Cards */}

                <div className="dashboard-info-section">

                    {summaryCards.map((card, index) => (

                        <div
                            className="dashboard-info-card"
                            key={index}
                        >

                            <div className="dashboard-info-icon">
                                <i className={card.icon}></i>
                            </div>

                            <h5>{card.title}</h5>

                            <h2>
                                {loading
                                    ? "Loading..."
                                    : `₹ ${card.amount.toLocaleString("en-IN")}`
                                }
                            </h2>

                            <p>{card.description}</p>

                        </div>

                    ))}

                </div>

            </div>

        </div>
    );
};

export default Dashboard;
