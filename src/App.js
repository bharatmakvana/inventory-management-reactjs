// src/App.js
import React, { useState } from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import Admin from './pages/Admin';
import Inventory from './pages/Inventory';
import LoginPage from './pages/LoginPage';
import InventoryList from './components/InventoryList';
import Footer from './components/Footer'; // Import the new Footer component
import AddProduct from './pages/AddProduct';
// import PrivateRoute from './components/PrivateRoute';

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [inventory, setInventory] = useState([
    { id: 1, name: 'Laptop', quantity: 10, isNewArrival: false, brand: 'Dell', connectivity: 'Wireless', rating: 4, price: 1200, category: 'Electronics', shortDescription: 'High performance laptop for everyday use.', sku: 'LAP001' },
    { id: 2, name: 'Phone', quantity: 20, isNewArrival: false, brand: 'Samsung', connectivity: 'Wireless', rating: 5, price: 800, category: 'Electronics', shortDescription: 'Latest smartphone with advanced features.', sku: 'PHN001' },
    { id: 3, name: 'Headphones', quantity: 30, isNewArrival: true, brand: 'JBL', connectivity: 'Wireless', rating: 4, price: 150, category: 'Audio', shortDescription: 'Noise-cancelling headphones with clear sound.', sku: 'HDP001' },
    { id: 4, name: 'Ear Burds', quantity: 40, isNewArrival: false, brand: 'Boat', connectivity: 'Wireless', rating: 3, price: 75, category: 'Audio', shortDescription: 'Compact and portable ear buds for music on the go.', sku: 'EBD001' },
    { id: 5, name: 'MacBook Pro', quantity: 10, isNewArrival: false, brand: 'Apple', connectivity: 'Wireless', rating: 5, price: 1800, category: 'Electronics', shortDescription: 'Powerful laptop for professionals.', sku: 'MAC001' },
    { id: 6, name: 'Desktop', quantity: 50, isNewArrival: true, brand: 'HP', connectivity: 'Wired', rating: 3, price: 700, category: 'Electronics', shortDescription: 'Reliable desktop computer for home or office.', sku: 'DES001' },
    { id: 7, name: 'Harddisk', quantity: 60, isNewArrival: false, brand: 'Seagate', connectivity: 'Wired', rating: 4, price: 100, category: 'Storage', shortDescription: 'External hard drive for backup and storage.', sku: 'HDD001' },
    { id: 8, name: 'iPhone 15 Pro Max', quantity: 6, isNewArrival: false, brand: 'Apple', connectivity: 'Wireless', rating: 4, price: 1100, category: 'Electronics', shortDescription: 'Premium smartphone with advanced camera.', sku: 'IPH001' },
    { id: 9, name: 'iPhone 16 Pro', quantity: 0, isNewArrival: true, brand: 'Apple', connectivity: 'Wireless', rating: 0, price: 1300, category: 'Electronics', shortDescription: 'Next-generation iPhone with cutting-edge technology.', sku: 'IPH002' }, // Example for Out of Stock and New Arrival
    { id: 10, name: 'Headphones JBL', quantity: 20, isNewArrival: false, brand: 'JBL', connectivity: 'Wireless', rating: 4, price: 120, category: 'Audio', shortDescription: 'Over-ear headphones with deep bass.', sku: 'HDP002' },
    { id: 11, name: 'Vivo Ear Burds', quantity: 0, isNewArrival: false, brand: 'Vivo', connectivity: 'Wireless', rating: 2, price: 60, category: 'Audio', shortDescription: 'Affordable ear buds for everyday listening.', sku: 'EBD002' }, // Example for Out of Stock
    { id: 12, name: 'Macmini', quantity: 30, isNewArrival: true, brand: 'Apple', connectivity: 'Wired', rating: 5, price: 900, category: 'Electronics', shortDescription: 'Compact and powerful mini desktop computer.', sku: 'MAC002' },
    { id: 13, name: 'Desktop LG', quantity: 40, isNewArrival: false, brand: 'LG', connectivity: 'Wired', rating: 3, price: 650, category: 'Electronics', shortDescription: 'All-in-one desktop with a sleek design.', sku: 'DES002' },
    { id: 14, name: 'iPad ', quantity: 20, isNewArrival: false, brand: 'Apple', connectivity: 'Wireless', rating: 4, price: 750, category: 'Electronics', shortDescription: 'Versatile tablet for work and entertainment.', sku: 'IPA001' },
    { id: 15, name: 'Smart TV', quantity: 15, isNewArrival: true, brand: 'Samsung', connectivity: 'Wireless', rating: 4, price: 950, category: 'Electronics', shortDescription: 'High-definition smart TV with streaming capabilities.', sku: 'TV001' },
    { id: 16, name: 'Webcam', quantity: 25, isNewArrival: false, brand: 'Logitech', connectivity: 'Wired', rating: 3, price: 50, category: 'Accessories', shortDescription: 'HD webcam for video calls and online meetings.', sku: 'WBC001' },
    { id: 17, name: 'Gaming Mouse', quantity: 18, isNewArrival: true, brand: 'Razer', connectivity: 'Wireless', rating: 5, price: 70, category: 'Gaming', shortDescription: 'Ergonomic gaming mouse with customizable buttons.', sku: 'GAM001' },
    { id: 18, name: 'Keyboard', quantity: 22, isNewArrival: false, brand: 'Logitech', connectivity: 'Wired', rating: 4, price: 80, category: 'Accessories', shortDescription: 'Mechanical keyboard for fast and accurate typing.', sku: 'KYB001' },
    { id: 19, name: 'Monitor', quantity: 12, isNewArrival: true, brand: 'Dell', connectivity: 'Wired', rating: 4, price: 300, category: 'Electronics', shortDescription: 'Full HD monitor for clear and vibrant visuals.', sku: 'MON001' },
    { id: 20, name: 'Printer', quantity: 8, isNewArrival: false, brand: 'HP', connectivity: 'Wireless', rating: 3, price: 200, category: 'Office', shortDescription: 'All-in-one printer for home or small office.', sku: 'PRN001' },
  ]);

  const handleLogin = (status) => {
    setIsLoggedIn(status);
    setIsAdmin(status); // Assume admin for simplicity
  };

  const handleAddItem = (item) => {
    setInventory([...inventory, { ...item, id: inventory.length + 1, isNewArrival: false, brand: item.brand || '', connectivity: item.connectivity || '', rating: item.rating || 0 }]);
  };

  const handleUpdateItem = (id, updatedItem) => {
    setInventory(inventory.map(item => item.id === id ? { ...item, ...updatedItem } : item));
  };

  const handleDeleteItem = (id) => {
    setInventory(inventory.filter(item => item.id !== id));
  };

  return (
    <Router>
      <Header isLoggedIn={isLoggedIn} isAdmin={isAdmin} onLogout={() => setIsLoggedIn(false)} />
       <div className='wrapper'>
          <div className="container mt-5">
            <Routes>
              <Route path="/" element={<Home />} />
              
              {/* Protected Route for Admin */}
              <Route
                path="/admin"
                element={
                  isLoggedIn ? (
                    <Admin items={inventory} onAddItem={handleAddItem} onUpdateItem={handleUpdateItem} />
                  ) : (
                    <Navigate to="/login" />
                  )
                }
              />

              {/* Inventory Page - Display for all users */}
              <Route
                path="/inventory"
                element={<Inventory items={inventory} onDelete={handleDeleteItem} isAdmin={isAdmin} onEdit={handleUpdateItem} />}
              />

              {/* Login Page */}
              <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />

              {/* Add Product Page */}
              <Route
                path="/add-product"
                element={
                  isLoggedIn ? (
                    <AddProduct onAddItem={handleAddItem} />
                  ) : (
                    <Navigate to="/login" />
                  )
                }
              />
            </Routes>
          </div>
        </div> 
      <Footer /> {/* Render the Footer component here */}
    </Router>
  );
};

export default App;
