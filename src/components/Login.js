// src/components/Login.js
import React, { useState } from 'react';
import { Form, Button, Alert, Link } from 'react-bootstrap';

const Login = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username === 'admin' && password === 'admin') {
      onLogin(true);
      setError('');
    } else {
      setError('Invalid credentials!');
    }
  };

  return (
    <section className="login-content">
      <div className='container'>
        <div className='row align-items-center justify-content-center height-self-center'>
          <div className="col-lg-8">
            <div className="card auth-card">
              <div className="card-body p-0">
                <div className="d-flex align-items-center auth-content">
                    <div className="col-lg-7 align-self-center">
                      <div className="p-3">
                          {error && <Alert variant="danger">{error}</Alert>}
                          <h2 className="mb-2">Sign In</h2>
                          <Form onSubmit={handleSubmit}>
                            <Form.Group>
                                <Form.Label>Username</Form.Label>
                                <Form.Control
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                required
                                />
                            </Form.Group>
                            <Form.Group>
                                <Form.Label>Password</Form.Label>
                                <Form.Control
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                />
                            </Form.Group>
                            <Button variant="primary" type="submit">
                                Login
                            </Button>
                          </Form>
                      </div>
                    </div>
                    <div className="col-lg-5 content-right">
                      <img src="../assets/images/login/01.png" className="img-fluid image-right" alt="" />
                    </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Login;
