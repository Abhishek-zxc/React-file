import React, { useState } from "react";
import './SignupForm.css';

const SignupForm = ({ onSubmit = () => { } }) => {
    const [form, setForm] = useState({
        email: "",
        username: "",
        password: "",
        confirm: "",
        terms: false,
    });

    const [errors, setErrors] = useState({});
    const [touched, setTouched] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);

    const validateField = (name, value) => {
        switch (name) {
            case 'email':
                if (!value.trim()) return 'Email is required';
                if (!/^\S+@\S+\.\S+$/.test(value.trim())) return 'Invalid email address';
                return '';
            case 'username':
                if (!value.trim()) return 'Username is required';
                if (value.length < 3) return 'Username must be at least 3 characters';
                return '';
            case 'password':
                if (!value) return 'Password is required';
                if (value.length < 8) return 'Password must be at least 8 characters';
                if (!/[A-Z]/.test(value)) return 'Password must include at least one uppercase letter';
                if (!/\d/.test(value)) return 'Password must include at least one number';
                return '';
            case 'confirm':
                if (!value) return 'Confirm password is required';
                if (value !== form.password) return 'Passwords do not match';
                return '';
            case 'terms':
                if (!form.terms) return 'You must accept the terms';
                return '';
            default:
                return '';
        }
    };

    const validateAll = () => {
        const newErrors = {};
        newErrors.email = validateField('email', form.email);
        newErrors.username = validateField('username', form.username);
        newErrors.password = validateField('password', form.password);
        newErrors.confirm = validateField('confirm', form.confirm);
        newErrors.terms = validateField('terms', form.terms);

        Object.keys(newErrors).forEach(key => {
            if (!newErrors[key]) delete newErrors[key];
        });

        return newErrors;
    };

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        const newValue = type === "checkbox" ? checked : value;

        setForm(prev => ({
            ...prev,
            [name]: newValue
        }));

        if (touched[name]) {
            const error = validateField(name, newValue);
            setErrors(prev => {
                const newErrors = { ...prev };
                if (error) {
                    newErrors[name] = error;
                } else {
                    delete newErrors[name];
                }
                return newErrors;
            });
        }
    };

    const handleBlur = (e) => {
        const { name } = e.target;
        setTouched(prev => ({ ...prev, [name]: true }));

        const error = validateField(name, form[name]);
        setErrors(prev => {
            const newErrors = { ...prev };
            if (error) {
                newErrors[name] = error;
            } else {
                delete newErrors[name];
            }
            return newErrors;
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        const allTouched = {
            email: true,
            username: true,
            password: true,
            confirm: true,
            terms: true,
        };
        setTouched(allTouched);

        const newErrors = validateAll();
        setErrors(newErrors);

        if (Object.keys(newErrors).length === 0) {
            await new Promise(resolve => setTimeout(resolve, 1500));
            onSubmit({
                email: form.email.trim(),
                username: form.username.trim(),
                password: form.password,
            });
        }

        setIsSubmitting(false);
    };

    const canSubmit = () => {
        return Object.keys(validateAll()).length === 0;
    };

    return (
        <div className="signup-container">
            <div className="background-animation">
                <div className="floating-shape shape-1"></div>
                <div className="floating-shape shape-2"></div>
                <div className="floating-shape shape-3"></div>
            </div>

            <div className="signup-card">
                <div className="card-header">
                    <div className="logo">
                        <div className="logo-icon">🚀</div>
                        <h2>TechStart</h2>
                    </div>
                    <div className="signup-header">
                        <h1>Join Our Community</h1>
                        <p>Create your account and start your journey with us</p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} noValidate className="signup-form">
                    <div className="form-group">
                        <div className="input-container">
                            <input
                                id="email"
                                name="email"
                                type="email"
                                value={form.email}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                className={`form-input ${errors.email && touched.email ? 'error' : ''} ${form.email && !errors.email ? 'success' : ''}`}
                                placeholder=" "
                            />
                            <label htmlFor="email" className="floating-label">
                                <span className="label-icon">✉️</span>
                                Email Address
                            </label>
                            <div className="input-border"></div>
                        </div>
                        {errors.email && touched.email && (
                            <div className="error-message">
                                <span className="error-icon">⚠️</span>
                                {errors.email}
                            </div>
                        )}
                    </div>

                    <div className="form-group">
                        <div className="input-container">
                            <input
                                id="username"
                                name="username"
                                type="text"
                                value={form.username}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                className={`form-input ${errors.username && touched.username ? 'error' : ''} ${form.username && !errors.username ? 'success' : ''}`}
                                placeholder=" "
                            />
                            <label htmlFor="username" className="floating-label">
                                <span className="label-icon">👤</span>
                                Username
                            </label>
                            <div className="input-border"></div>
                        </div>
                        {errors.username && touched.username && (
                            <div className="error-message">
                                <span className="error-icon">⚠️</span>
                                {errors.username}
                            </div>
                        )}
                    </div>

                    <div className="form-group">
                        <div className="input-container">
                            <input
                                id="password"
                                name="password"
                                type="password"
                                value={form.password}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                className={`form-input ${errors.password && touched.password ? 'error' : ''} ${form.password && !errors.password ? 'success' : ''}`}
                                placeholder=" "
                                aria-label="Password"
                            />
                            <label htmlFor="password" className="floating-label">
                                <span className="label-icon">🔒</span>
                                Password
                            </label>
                            <div className="input-border"></div>
                        </div>
                        {errors.password && touched.password && (
                            <div className="error-message">
                                <span className="error-icon">⚠️</span>
                                {errors.password}
                            </div>
                        )}
                    </div>

                    <div className="form-group">
                        <div className="input-container">
                            <input
                                id="confirm"
                                name="confirm"
                                type="password"
                                value={form.confirm}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                className={`form-input ${errors.confirm && touched.confirm ? 'error' : ''} ${form.confirm && !errors.confirm ? 'success' : ''}`}
                                placeholder=" "
                                aria-label="Confirm Password"
                            />
                            <label htmlFor="confirm" className="floating-label">
                                <span className="label-icon">✅</span>
                                Confirmation
                            </label>
                            <div className="input-border"></div>
                        </div>
                        {errors.confirm && touched.confirm && (
                            <div className="error-message">
                                <span className="error-icon">⚠️</span>
                                {errors.confirm}
                            </div>
                        )}
                    </div>

                    <div className="form-group checkbox-group">
                        <label htmlFor="terms" className="checkbox-label">
                            <input
                                id="terms"
                                name="terms"
                                type="checkbox"
                                checked={form.terms}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                className="checkbox-input"
                            />
                            <span className="custom-checkbox">
                                <span className="checkmark">✓</span>
                            </span>
                            <span className="checkbox-text">
                                I agree to the <a href="#terms" className="link">Terms of Service</a> and <a href="#privacy" className="link">Privacy Policy</a>
                            </span>
                        </label>
                        {errors.terms && touched.terms && (
                            <div className="error-message">
                                <span className="error-icon">⚠️</span>
                                {errors.terms}
                            </div>
                        )}
                    </div>

                    <button
                        type="submit"
                        disabled={!canSubmit() || isSubmitting}
                        className={`submit-button ${isSubmitting ? 'submitting' : ''}`}
                    >
                        {isSubmitting ? (
                            <>
                                <div className="button-spinner"></div>
                                Creating Your Account...
                            </>
                        ) : (
                            <>
                                <span className="button-icon">🎉</span>
                                Get Started Now
                            </>
                        )}
                    </button>
                </form>

                <div className="signup-footer">
                    <div className="divider">
                        <span>Or continue with</span>
                    </div>
                    <div className="social-buttons">
                        <button type="button" className="social-button google">
                            <span className="social-icon">🔍</span>
                            Google
                        </button>
                        <button type="button" className="social-button github">
                            <span className="social-icon">💻</span>
                            GitHub
                        </button>
                    </div>
                    <p className="login-link">
                        Already have an account? <a href="#login" className="link">Sign In</a>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default SignupForm;