// src/pages/Admin.js
import React, { useState } from 'react';
import { Container, Button, Card, ListGroup, Row, Col, Tab, Tabs, Nav } from 'react-bootstrap';
import InventoryForm from '../components/InventoryForm';

import { Link, useNavigate } from 'react-router-dom';

const Admin = ({ items, onAddItem, onUpdateItem }) => {
  const [selectedItem, setSelectedItem] = useState(null);
  const [key, setKey] = useState('addEdit'); // State for active tab
  const navigate = useNavigate();

  const handleEdit = (item) => {
    setSelectedItem(item);
    navigate('/add-product', { state: { item } });
    // setKey('addEdit'); // This is no longer needed as we navigate away
  };

  const handleAddItem = (item) => {
    if (selectedItem) {
      onUpdateItem(selectedItem.id, item);
    } else {
      onAddItem(item);
    }
    setSelectedItem(null);
    // Optional: Switch to reports tab after adding/updating, or stay on addEdit
    // setKey('reports');
  };

  // Reporting calculations
  const totalUniqueItems = items.length;
  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);
  const lowStockItems = items.filter(item => item.quantity < 10);

  return (

    <>
      <div className='container-fluid'>
        <div className='row'>
          <div className='col-12'>
            <div className='d-flex flex-wrap flex-wrap align-items-center justify-content-between mb-4'>
              <div>
                <h4 className="mb-3">Product List</h4>
                <p className="mb-0">The product list effectively dictates product presentation and provides space<br /> to list your products and offering in the most appealing way.</p>
              </div>
              <Nav.Link as={Link} to="/add-product" className='btn btn-primary add-list'>
              <i className="las la-plus mr-3"></i>
              Add Product
              </Nav.Link>
            </div>

          </div>
          <div className='col-12'>
            <div className='table-responsive rounded mb-3'>
              <table className='data-tables table mb-0 tbl-server-info'>
                <thead className="bg-white text-uppercase">
                  <tr className="ligth ligth-data">
                    <th>
                      <div className="checkbox d-inline-block">
                      <input type="checkbox" className="checkbox-input" id="checkbox1" />
                      <label htmlFor="checkbox1" className="mb-0"></label>
                      </div>
                    </th>
                    <th>Product</th>
                    <th>Brand Name</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>SKU</th>
                    <th>Short Description</th>
                    <th className='text-center'>Quantity</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody className="ligth-body">
                  {items.map(item => (
                    <tr key={item.id}>
                      <td>
                        <div class="checkbox d-inline-block">
                          <input type="checkbox" className="checkbox-input" id={`checkbox-${item.id}`} />
                          <label htmlFor={`checkbox-${item.id}`} class="mb-0"></label>
                        </div>
                      </td>
                      <td>
                        <div className="d-flex align-items-center">
                          <img src={`https://placehold.co/375x250?text=${item.name.replace(' ', '+')}`} className="img-fluid rounded avatar-50 mr-3" alt="image" />
                          <div>{item.name}</div>
                        </div>
                      </td>
                      <td>{item.brand}</td>
                      <td>{item.category}</td>
                      <td>${item.price}</td>
                      <td>{item.sku}</td>
                      <td>{item.shortDescription}</td>
                      <td className='text-center'>{item.quantity}</td>
                      <td>
                        <Button variant="primary" onClick={() => handleEdit(item)} className="ms-auto"><i className='ri-pencil-line mr-0'></i> Edit</Button>
                      </td>
                    </tr>
                    
                  ))}
                  
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Admin;
