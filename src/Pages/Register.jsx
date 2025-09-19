import React from 'react';

function Register() {
  return (
    <div className="d-flex align-items-center justify-content-center min-vh-100 bg-gradient-primary-light">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-8 col-lg-6">
            <div className="card shadow-xl border-0 rounded-4 custom-register-card-v2">
              <div className="card-body p-5">
                <div className="text-center mb-5">
                  <h1 className="card-title text-dark mb-2 fw-bolder fs-2">
                    Join Event Ease
                  </h1>
                  <p className="text-muted fs-6">
                    Create your account to get started.
                  </p>
                </div>
                
                <form>
                  <div className="mb-4">
                    <label htmlFor="fullName" className="form-label text-muted small mb-1">Full Name</label>
                    <input
                      type="text"
                      className="form-control form-control-lg border-0 bg-light rounded-3"
                      id="fullName"
                      placeholder="Enter your full name"
                      autoComplete="name"
                      required
                    />
                  </div>

                  <div className="mb-4">
                    <label htmlFor="email" className="form-label text-muted small mb-1">Email Address</label>
                    <input
                      type="email"
                      className="form-control form-control-lg border-0 bg-light rounded-3"
                      id="email"
                      placeholder="name@example.com"
                      autoComplete="email"
                      required
                    />
                  </div>

                  <div className="mb-4">
                    <label htmlFor="password" className="form-label text-muted small mb-1">Password</label>
                    <input
                      type="password"
                      className="form-control form-control-lg border-0 bg-light rounded-3"
                      id="password"
                      placeholder="••••••••"
                      autoComplete="new-password"
                      required
                    />
                  </div>
                  
                  <div className="mb-5">
                    <label htmlFor="confirmPassword" className="form-label text-muted small mb-1">Confirm Password</label>
                    <input
                      type="password"
                      className="form-control form-control-lg border-0 bg-light rounded-3"
                      id="confirmPassword"
                      placeholder="••••••••"
                      autoComplete="new-password"
                      required
                    />
                  </div>

                  <div className="d-grid mb-3">
                    <button type="submit" className="btn btn-primary btn-lg rounded-3 custom-btn-gradient">
                      Register
                    </button>
                  </div>

                  <div className="d-grid">
                    <button type="reset" className="btn btn-outline-secondary btn-lg rounded-3">
                      Clear Form
                    </button>
                  </div>

                  <div className="text-center mt-5 text-muted">
                    Already have an account? <a href="/Login" className="text-decoration-none text-primary fw-semibold">Login Now</a>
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

export default Register;