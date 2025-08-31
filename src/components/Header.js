// src/components/Header.js
import React from 'react';
import { Navbar, Nav, Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Header = ({ isLoggedIn, isAdmin, onLogout }) => {
  return (
    <Navbar bg="dark" variant="dark">
      <Container>
        <a href='/' className='logo-title light-logo'>Inventory System</a>
        <Nav className="ml-auto">
          <Nav.Link as={Link} to="/">Home</Nav.Link>
          <Nav.Link as={Link} to="/inventory">Inventory</Nav.Link>
          {isAdmin && <Nav.Link as={Link} to="/admin">Admin</Nav.Link>}
          {isLoggedIn ? (
            <Nav.Link onClick={onLogout}>Logout</Nav.Link>
          ) : (
            <Nav.Link as={Link} to="/login">Login</Nav.Link>
          )}
        </Nav>
      </Container>
    </Navbar>
  );
};

export default Header;
