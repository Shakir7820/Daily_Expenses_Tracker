
import React, { useState } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useNavigate } from 'react-router-dom';
import Navbar from './Navbar';

const ChangePassword = () => {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        old_password: '',
        new_password: '',
        confirm_password: ''
    });

    const [loading, setLoading] = useState(false);

    // Handle Input Change
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // Handle Form Submit
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (formData.new_password !== formData.confirm_password) {
            toast.error('New password and confirm password do not match!');
            return;
        }

        if (formData.new_password.length < 8) {
            toast.error('Password must contain at least 8 characters!');
            return;
        }

        const userId = localStorage.getItem('userId');

        if (!userId) {
            toast.error('Please login first!');
            navigate('/login');
            return;
        }

        setLoading(true);

        try {

            const response = await fetch(
                'http://127.0.0.1:8000/api/change-password/',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        userId: userId,
                        old_password: formData.old_password,
                        new_password: formData.new_password,
                        confirm_password: formData.confirm_password
                    })
                }
            );

            const data = await response.json();

            if (response.ok) {

                toast.success(
                    data.message || 'Password changed successfully!'
                );

                setFormData({
                    old_password: '',
                    new_password: '',
                    confirm_password: ''
                });

                setTimeout(() => {
                    localStorage.removeItem('userId');
                    localStorage.removeItem('userName');
                    navigate('/login');
                }, 2000);

            } else {

                toast.error(
                    data.message || 'Password change failed!'
                );

            }

        } catch (error) {

            console.error('Change Password Error:', error);

            toast.error('Server error! Please try again.');

        } finally {
            setLoading(false);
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
                            <i className="fas fa-lock"></i>
                        </div>

                        <h2>Change Password</h2>

                        <p>
                            Update your account password securely.
                        </p>

                    </div>

                    {/* Change Password Form */}

                    <form
                        className="signup-card"
                        onSubmit={handleSubmit}
                    >

                        {/* Old Password */}

                        <div className="mb-4">

                            <label className="signup-label">
                                Old Password
                            </label>

                            <div className="input-group signup-input-group">

                                <span className="input-group-text">
                                    <i className="fas fa-lock"></i>
                                </span>

                                <input
                                    type="password"
                                    name="old_password"
                                    className="form-control"
                                    value={formData.old_password}
                                    onChange={handleChange}
                                    placeholder="Enter old password"
                                    required
                                />

                            </div>

                        </div>

                        {/* New Password */}

                        <div className="mb-4">

                            <label className="signup-label">
                                New Password
                            </label>

                            <div className="input-group signup-input-group">

                                <span className="input-group-text">
                                    <i className="fas fa-key"></i>
                                </span>

                                <input
                                    type="password"
                                    name="new_password"
                                    className="form-control"
                                    value={formData.new_password}
                                    onChange={handleChange}
                                    placeholder="Enter new password"
                                    required
                                />

                            </div>

                        </div>

                        {/* Confirm Password */}

                        <div className="mb-4">

                            <label className="signup-label">
                                Confirm New Password
                            </label>

                            <div className="input-group signup-input-group">

                                <span className="input-group-text">
                                    <i className="fas fa-shield-alt"></i>
                                </span>

                                <input
                                    type="password"
                                    name="confirm_password"
                                    className="form-control"
                                    value={formData.confirm_password}
                                    onChange={handleChange}
                                    placeholder="Confirm new password"
                                    required
                                />

                            </div>

                        </div>

                        {/* Submit Button */}

                        <button
                            type="submit"
                            className="btn signup-submit-btn w-100"
                            disabled={loading}
                        >

                            {loading ? (
                                <>
                                    <span className="spinner-border spinner-border-sm me-2"></span>
                                    Updating Password...
                                </>
                            ) : (
                                <>
                                    <i className="fas fa-key me-2"></i>
                                    Change Password
                                </>
                            )}

                        </button>

                        {/* Footer */}

                        <div className="signup-footer text-center mt-4">

                            <button
                                type="button"
                                className="signup-login-link"
                                onClick={() => navigate('/login')}
                            >
                                Back to Login
                            </button>

                        </div>

                    </form>

                    {/* Security Message */}

                    <div className="signup-security text-center mt-4">

                        <i className="fas fa-shield-alt me-2"></i>

                        Your password is securely updated.

                    </div>

                </div>

            </div>

        </div>
    );
};

export default ChangePassword;
