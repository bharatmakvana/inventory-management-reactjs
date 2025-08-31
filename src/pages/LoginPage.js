// src/pages/LoginPage.js
import React, { useState } from 'react';
import { Form, Button, Alert, Container, Card, Row, Col, Nav } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import loginImage from '../Assets/images/01.png';

const LoginPage = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // Example of a simple login check (admin login)
    if (username === 'admin' && password === 'admin') {
      onLogin(true);  // Grant login success
      setError('');
      navigate('/admin'); // Redirect to /admin after successful login
    } else {
      setError('Invalid username or password!');
    }
  };

  return (
    <section className="login-content">
      <Container className="container">
        <Row className="row align-items-center justify-content-center height-self-center">
          <Col md={8} lg={8}>
            <Card className="card auth-card">
              <Card.Body className='card-body p-0'>
                <div className='d-flex align-items-center auth-content'>
                  <div className='col-lg-7 align-self-center'>
                    <div className="p-3">
                        <h2 className="mb-2">Sign In</h2>
                        <p>Login to stay connected.</p>
                        {error && <Alert variant="danger" className="text-center">{error}</Alert>}
                        <Form onSubmit={handleLogin}>
                          <Row>
                          <Col md={12}>
                            <Form.Group controlId="formUsername" className="form-group floating-label">
                              <Form.Control
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                required
                                className='floating-input form-control'
                                placeholder=''
                              />
                              <label htmlFor='formUsername'>Username</label>
                            </Form.Group>
                          </Col>
                          <Col md={12}>
                          <Form.Group controlId="formPassword" className="form-group floating-label">
                          <Form.Control
                              type="password"
                              value={password}
                              onChange={(e) => setPassword(e.target.value)}
                              required
                              className='floating-input form-control'
                              placeholder=''

                            />
                            <label htmlFor='formPassword'>Password</label>
                          </Form.Group>
                          </Col>
                          <Col md={6}>
                            <div className="custom-control custom-checkbox mb-3">
                              <input type="checkbox" className="custom-control-input" id="customCheck1" />
                              <label className="custom-control-label control-label-1" htmlFor="customCheck1">Remember Me</label>
                            </div>
                          </Col>
                          <Col md={6}>
                            <Nav.Link as={Link} to="/" className='text-primary float-right'>Forgot Password?</Nav.Link>
                          </Col>
                          </Row>
                          <Button variant="primary" type="submit" className="w-100">
                           Sign In
                          </Button>
                          <p className="mt-3 d-flex align-items-center">
                            Create an Account <Nav.Link as={Link} to="/" className='text-primary'>Sign Up</Nav.Link>
                          </p>
                        </Form>
                    </div>
                  </div>
                  <div className="col-lg-5 content-right">
                    <img src={loginImage} className="img-fluid image-right" alt="" />
                  </div>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default LoginPage;
