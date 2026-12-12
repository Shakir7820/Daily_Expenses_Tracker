
import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

const Home = () => {
    const userId = localStorage.getItem("userId");

    return (
        <div className="home-page">
            <div className="home-content">

                <div className="home-icon">
                    <i className="fas fa-wallet"></i>
                </div>

                <span className="home-badge">
                    Smart Personal Finance Management
                </span>

                <h1>
                    Welcome to <br />
                    <span>Daily Expenses Tracker</span>
                </h1>

                <p className="home-description">
                    Track your daily expenses, manage your budget,
                    and take control of your financial life.
                    Make smarter spending decisions every day.
                </p>

                <div className="home-buttons">
                    {userId ? (
                        <Link
                            to="/dashboard"
                            className="btn home-dashboard-btn"
                        >
                            <i className="fas fa-tachometer-alt me-2"></i>
                            Go to Dashboard
                        </Link>
                    ) : (
                        <>
                            <Link
                                to="/signup"
                                className="btn home-signup-btn"
                            >
                                <i className="fas fa-user-plus me-2"></i>
                                Get Started
                            </Link>

                            <Link
                                to="/login"
                                className="btn home-login-btn"
                            >
                                <i className="fas fa-sign-in-alt me-2"></i>
                                Login
                            </Link>
                        </>
                    )}
                </div>

                <div className="home-features">
                    <div className="home-feature">
                        <i className="fas fa-chart-line"></i>
                        <span>Track Expenses</span>
                    </div>

                    <div className="home-feature">
                        <i className="fas fa-wallet"></i>
                        <span>Manage Budget</span>
                    </div>

                    <div className="home-feature">
                        <i className="fas fa-chart-pie"></i>
                        <span>View Reports</span>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Home;
