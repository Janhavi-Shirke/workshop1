import React, { useState } from 'react';

function Login() {
  const [form, setForm] = useState({
    email: '',
    password: ''
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });

    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!form.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      newErrors.email = 'Enter a valid email';
    }

    if (!form.password) {
      newErrors.password = 'Password is required';
    } else if (form.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
    } else {
      setErrors({});
      alert('Login Successful'); // Replace with actual login logic
    }
  };

  const handleReset = () => {
    setForm({ email: '', password: '' });
    setErrors({});
  };

  return (
    <div className="d-flex align-items-center justify-content-center min-vh-100 bg-light">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-7 col-lg-5">
            <div className="card shadow-lg p-4 custom-login-card">
              <div className="card-body">
                <h2 className="card-title text-center text-primary mb-4 fw-bold">
                  Welcome Back!
                </h2>
                <p className="text-center text-muted mb-4">
                  Log in to manage your events.
                </p>
                <form onSubmit={handleSubmit} onReset={handleReset}>
                  <div className="mb-3">
                    <label htmlFor="email" className="form-label visually-hidden">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      className={`form-control form-control-lg border-primary ${errors.email ? 'is-invalid' : ''}`}
                      id="email"
                      placeholder="Email Address"
                      autoComplete="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                    />
                    {errors.email && (
                      <div className="invalid-feedback">{errors.email}</div>
                    )}
                  </div>

                  <div className="mb-4">
                    <label htmlFor="password" className="form-label visually-hidden">
                      Password
                    </label>
                    <input
                      type="password"
                      name="password"
                      className={`form-control form-control-lg border-primary ${errors.password ? 'is-invalid' : ''}`}
                      id="password"
                      placeholder="Password"
                      autoComplete="current-password"
                      value={form.password}
                      onChange={handleChange}
                      required
                    />
                    {errors.password && (
                      <div className="invalid-feedback">{errors.password}</div>
                    )}
                  </div>

                  <div className="d-flex justify-content-between align-items-center mb-4">
                    <div className="form-check">
                      <input type="checkbox" className="form-check-input" id="rememberMe" />
                      <label className="form-check-label text-muted" htmlFor="rememberMe">
                        Remember me
                      </label>
                    </div>
                    <a href="#" className="text-decoration-none text-primary fw-semibold">Forgot Password?</a>
                  </div>

                  <div className="d-grid mb-3">
                    <button type="submit" className="btn btn-primary btn-lg custom-btn-primary">
                      Login
                    </button>
                  </div>

                  <div className="d-grid">
                    <button type="reset" className="btn btn-outline-secondary btn-lg">
                      Clear Form
                    </button>
                  </div>

                  <div className="text-center mt-4 text-muted">
                    Don't have an account? <a href="/Register" className="text-decoration-none text-primary fw-semibold">Register</a>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
