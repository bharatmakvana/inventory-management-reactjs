// src/pages/Home.js
import React from 'react';
import { Container, Row, Col, Button, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="home-page mb-5">
      {/* About Us Section */}
      <div className="about-section bg-light py-5 px-4 rounded-4 mb-5">
        <Container>
          <Row className="align-items-center">
            <Col md={6}>
              <h2 className="mb-3">About Our System</h2>
              <p>Our Inventory Management System is designed to simplify inventory tracking and control for businesses of all sizes. We provide a robust, user-friendly platform that helps you minimize waste, optimize stock levels, and improve operational efficiency.</p>
              <p>With intuitive features like advanced filtering, detailed reporting, and secure admin access, you can focus more on growing your business and less on manual inventory headaches.</p>
              <Button variant="primary" as={Link} to="/admin" className="btn-lg">Learn More</Button> {/* Link to admin or another info page */}
            </Col>
            <Col md={6} className="text-center">
              <img src="https://placehold.co/550x350?text=Inventory+System" alt="Inventory System" className="img-fluid rounded shadow-lg" />
            </Col>
          </Row>
        </Container>
      </div>

      {/* Hero Section */}
      <div className="hero-section text-center py-5 bg-primary text-white rounded-4">
        <Container>
          <Row className="align-items-center">
            <Col>
              <h1 className="display-4">Efficient Inventory Management at Your Fingertips</h1>
              <p className="lead mb-4">Streamline your stock, track products, and manage your business with ease.</p>
              <Button variant="light" size="lg" as={Link} to="/inventory">Explore Inventory</Button>
            </Col>
          </Row>
        </Container>
      </div>

      {/* Features Section */}
      <div className="py-5">
        <h2 className="text-center mb-5">Key Features</h2>
        <Row className="g-4">
          <Col md={4}>
            <Card className="h-100 shadow-sm text-center rounded-4">
              <Card.Body className="p-4">
                <i className="bi bi-box-seam display-4 text-primary"></i>
                <Card.Title className="mt-3">Centralized Stock</Card.Title>
                <Card.Text>Keep all your inventory in one place for easy access and management.</Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="h-100 shadow-sm text-center rounded-4">
              <Card.Body className="p-4">
                <i className="bi bi-graph-up display-4 text-success"></i>
                <Card.Title className="mt-3">Insightful Reports</Card.Title>
                <Card.Text>Generate detailed reports to analyze stock levels and sales trends.</Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="h-100 shadow-sm text-center rounded-4">
              <Card.Body className="p-4">
                <i className="bi bi-phone display-4 text-info"></i>
                <Card.Title className="mt-3">Mobile Friendly</Card.Title>
                <Card.Text>Access your inventory on the go from any device, anytime, anywhere.</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </div>

      
    </div>
  );
};

export default Home;
