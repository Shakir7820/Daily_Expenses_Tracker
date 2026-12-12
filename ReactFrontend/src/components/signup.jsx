
import React, { useState } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import './Signup.css';

const Signup = () => {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        Fullname: '',
        email: '',
        password: '',
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handlesubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch('http://127.0.0.1:8000/api/signup/', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });

            if (response.status === 201) {

                toast.success('Signup successful! Please Login.');

                setTimeout(() => {
                    navigate('/login');
                }, 2000);

            } else {

                const data = await response.json();
                toast.error(data.message);

            }

        } catch (error) {

            console.error('Error:', error);
            toast.error('Something went Wrong please try again');

        }
    };

    return (

        <div className="signup-page">

            <ToastContainer position="top-right" />

            <div className="container py-5">

                <div className="signup-wrapper mx-auto">

                    {/* Heading */}

                    <div className="text-center signup-heading mb-4">

                        <div className="signup-main-icon">
                            <i className="fas fa-user-plus"></i>
                        </div>

                        <h2>Create Your Account</h2>

                        <p>
                            Join Expenses Tracker and manage your finances smarter.
                        </p>

                    </div>


                    {/* Signup Form */}

                    <form
                        className="signup-card"
                        onSubmit={handlesubmit}
                    >

                        <div className="mb-4">

                            <label className="signup-label">
                                Full Name
                            </label>

                            <div className="input-group signup-input-group">

                                <span className="input-group-text">
                                    <i className="fas fa-user"></i>
                                </span>

                                <input
                                    type="text"
                                    name="Fullname"
                                    className="form-control"
                                    value={formData.Fullname}
                                    onChange={handleChange}
                                    required
                                    placeholder="Enter your full name"
                                />

                            </div>

                        </div>


                        <div className="mb-4">

                            <label className="signup-label">
                                Email Address
                            </label>

                            <div className="input-group signup-input-group">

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


                        <div className="mb-4">

                            <label className="signup-label">
                                Password
                            </label>

                            <div className="input-group signup-input-group">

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
                                    placeholder="Create your password"
                                />

                            </div>

                        </div>


                        <button
                            type="submit"
                            className="btn signup-submit-btn w-100"
                        >

                            <i className="fas fa-user-plus me-2"></i>
                            Create Account

                        </button>


                        <div className="signup-footer text-center mt-4">

                            <span>Already have an account?</span>

                            <button
                                type="button"
                                className="signup-login-link"
                                onClick={() => navigate('/login')}
                            >
                                Login
                            </button>

                        </div>

                    </form>


                    <div className="signup-security text-center mt-4">

                        <i className="fas fa-shield-alt me-2"></i>
                        Your information is securely submitted.

                    </div>

                </div>

            </div>

        </div>

    );
};

export default Signup;
