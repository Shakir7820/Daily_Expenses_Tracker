
import React from "react";

import {
    FaHome,
    FaUserPlus,
    FaSignInAlt,
    FaTachometerAlt,
    FaPlusCircle,
    FaTasks,
    FaFileAlt,
    FaKey,
    FaSignOutAlt,
    FaWallet
} from "react-icons/fa";

import { useNavigate } from "react-router-dom";
import './Navbar.css';

const Navbar = () => {

    const navigate = useNavigate();
    const userId = localStorage.getItem("userId");

    const handleLogout = () => {
        localStorage.removeItem("userId");
        navigate("/");
    };

    return (

        <nav className="navbar navbar-expand-lg premium-navbar" data-bs-theme="dark">

            <div className="container-fluid">

                <a className="navbar-brand" href="/">
                    <FaWallet className="me-2" />
                    Expenses Tracker
                </a>

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarSupportedContent"
                    aria-controls="navbarSupportedContent"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div
                    className="collapse navbar-collapse"
                    id="navbarSupportedContent"
                >

                    <ul className="navbar-nav ms-auto mb-2 mb-lg-0 gap-2">

                        <li className="nav-item">
                            <a className="nav-link" href="/">
                                <FaHome className="me-1" /> Home
                            </a>
                        </li>

                        {userId ? (
                            <>
                                <li className="nav-item">
                                    <a className="nav-link" href="/dashboard">
                                        <FaTachometerAlt className="me-1" /> Dashboard
                                    </a>
                                </li>

                                <li className="nav-item">
                                    <a className="nav-link" href="/add-expense">
                                        <FaPlusCircle className="me-1" /> Add Expense
                                    </a>
                                </li>

                                <li className="nav-item">
                                    <a className="nav-link" href="/manage-expense">
                                        <FaTasks className="me-1" /> Manage Expense
                                    </a>
                                </li>

                                <li className="nav-item">
                                    <a className="nav-link" href="/expense-report">
                                        <FaFileAlt className="me-1" /> Expense Report
                                    </a>
                                </li>

                                <li className="nav-item">
                                    <a className="nav-link" href="/change-password">
                                        <FaKey className="me-1" /> Change Password
                                    </a>
                                </li>

                                <li className="nav-item">
                                    <button
                                        type="button"
                                        className="btn btn-danger"
                                        onClick={handleLogout}
                                    >
                                        <FaSignOutAlt className="me-1" /> Logout
                                    </button>
                                </li>
                            </>
                        ) : (
                            <>
                                <li className="nav-item">
                                    <a className="nav-link" href="/signup">
                                        <FaUserPlus className="me-1" /> Signup
                                    </a>
                                </li>

                                <li className="nav-item">
                                    <a className="nav-link" href="/login">
                                        <FaSignInAlt className="me-1" /> Login
                                    </a>
                                </li>
                            </>
                        )}

                    </ul>

                </div>

            </div>

        </nav>
    );
};

export default Navbar;
