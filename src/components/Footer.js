// src/components/Footer.js
import React from 'react';
import { Container, Row, Col, Nav, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="bg-dark text-white pt-5 pb-4">
      <Container>
        <Row>
          {/* About Section */}
          <Col lg={4} md={6} className="mb-4 mb-lg-0">
            <h5 className="text-uppercase fw-bold mb-4">Inventory System</h5>
            <p className="text-muted">A modern solution for efficient inventory management. Streamline your stock, track products, and manage your business with ease.</p>
          </Col>

          {/* Quick Links */}
          <Col lg={2} md={6} className="mb-4 mb-lg-0">
            <h5 className="text-uppercase fw-bold mb-4">Quick Links</h5>
            <Nav className="flex-column">
              <Nav.Link as={Link} to="/" className="text-white-50">Home</Nav.Link>
              <Nav.Link as={Link} to="/inventory" className="text-white-50">Inventory</Nav.Link>
              <Nav.Link as={Link} to="/admin" className="text-white-50">Admin</Nav.Link>
              <Nav.Link as={Link} to="/login" className="text-white-50">Login</Nav.Link>
            </Nav>
          </Col>

          {/* Social Media */}
          <Col lg={3} md={6} className="mb-4 mb-lg-0">
            <h5 className="text-uppercase fw-bold mb-4">Follow Us</h5>
            <div>
              <a href="#" className="text-white-50 me-3"><i className="bi bi-facebook fs-4"></i></a>
              <a href="#" className="text-white-50 me-3"><i className="bi bi-twitter fs-4"></i></a>
              <a href="#" className="text-white-50 me-3"><i className="bi bi-instagram fs-4"></i></a>
              <a href="#" className="text-white-50"><i className="bi bi-linkedin fs-4"></i></a>
            </div>
          </Col>

          {/* Newsletter */}
          <Col lg={3} md={6} className="mb-4 mb-lg-0">
            <h5 className="text-uppercase fw-bold mb-4">Newsletter</h5>
            <p className="text-muted">Stay updated with our latest features and news.</p>
            <div className="input-group mb-3">
              <input type="email" className="form-control" placeholder="Your email" aria-label="Your email" />
              <Button variant="primary" id="button-addon2">Subscribe</Button>
            </div>
          </Col>
        </Row>
        <hr className="my-4 bg-secondary" />
        <Row className="align-items-center">
          <Col md={6} className="text-center text-md-start mb-3 mb-md-0">
            <p className="mb-0 text-muted">&copy; {new Date().getFullYear()} Inventory System. All rights reserved.</p>
          </Col>
          <Col md={6} className="text-center text-md-end">
            <Button variant="outline-light" onClick={scrollToTop} className="rounded-circle p-2">
              <i className="bi bi-arrow-up"></i>
            </Button>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer; 