
import React, { useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate, Link } from "react-router-dom";
import "./Login.css";

const Login = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await fetch(
                "http://127.0.0.1:8000/api/login/",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(formData),
                }
            );

            const data = await response.json();

            if (response.ok) {
                toast.success("Login Successful!");

                localStorage.setItem("userId", data.userId);
                localStorage.setItem("userName", data.userName);

                setTimeout(() => {
                    navigate("/dashboard");
                }, 2000);
            } else {
                toast.error("Your email or password is wrong.");
            }
        } catch (error) {
            console.error("Login Error:", error);

            toast.error(
                "Unable to connect to server. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <ToastContainer
                position="top-right"
                autoClose={3000}
                hideProgressBar={false}
                newestOnTop
                closeOnClick
                pauseOnHover
                draggable
                theme="colored"
            />

            <div className="login-page">
                <div className="login-wrapper">

                    <div className="login-heading text-center">
                        <div className="login-icon">
                            <i className="fas fa-wallet"></i>
                        </div>

                        <h2>Welcome Back!</h2>

                        <p>
                            Login to manage your expenses
                        </p>
                    </div>

                    <form
                        className="login-card"
                        onSubmit={handleSubmit}
                    >
                        <div className="mb-4">
                            <label className="form-label">
                                Email Address
                            </label>

                            <div className="input-group premium-input">
                                <span className="input-group-text">
                                    <i className="fas fa-envelope"></i>
                                </span>

                                <input
                                    type="email"
                                    name="email"
                                    className="form-control"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    placeholder="Enter your email"
                                />
                            </div>
                        </div>

                        <div className="mb-3">
                            <label className="form-label">
                                Password
                            </label>

                            <div className="input-group premium-input">
                                <span className="input-group-text">
                                    <i className="fas fa-lock"></i>
                                </span>

                                <input
                                    type="password"
                                    name="password"
                                    className="form-control"
                                    value={formData.password}
                                    onChange={handleChange}
                                    required
                                    placeholder="Enter your password"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="btn login-btn w-100 mt-4"
                            disabled={loading}
                        >
                            {loading ? (
                                <>
                                    <span className="spinner-border spinner-border-sm me-2"></span>
                                    Please wait...
                                </>
                            ) : (
                                <>
                                    <i className="fas fa-sign-in-alt me-2"></i>
                                    Login to Account
                                </>
                            )}
                        </button>

                        <div className="login-footer text-center">
                            <p>
                                Don't have an account?
                                {" "}
                                <Link to="/signup">
                                    Create Account
                                </Link>
                            </p>
                        </div>

                        <div className="login-security text-center">
                            <i className="fas fa-shield-alt me-2"></i>
                            Your account is safe and secure
                        </div>
                    </form>

                </div>
            </div>
        </>
    );
};

export default Login;
