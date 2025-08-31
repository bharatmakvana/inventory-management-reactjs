// src/components/InventoryForm.js
import React, { useState, useEffect } from 'react';
import { Form, Button, Row, Col } from 'react-bootstrap';

const InventoryForm = ({ item, onSubmit }) => {
  const [formData, setFormData] = useState({
    name: '',
    quantity: '',
    brand: '',
    connectivity: '',
    rating: '',
    price: '',
    category: '',
    shortDescription: '',
    sku: '',
  });

  useEffect(() => {
    if (item) {
      setFormData({
        name: item.name || '',
        quantity: parseInt(item.quantity) || 0,
        brand: item.brand || '',
        connectivity: item.connectivity || '',
        rating: item.rating !== undefined ? parseInt(item.rating) || 0 : '',
        price: parseFloat(item.price) || 0,
        category: item.category || '',
        shortDescription: item.shortDescription || '',
        sku: item.sku || '',
      });
    } else {
      setFormData({ name: '', quantity: '', brand: '', connectivity: '', rating: '', price: '', category: '', shortDescription: '', sku: '' });
    }
  }, [item]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]:
        name === 'quantity' || name === 'rating' ? parseInt(value) || 0 :
        name === 'price' ? parseFloat(value) || 0 : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
    setFormData({ name: '', quantity: '', brand: '', connectivity: '', rating: '', price: '', category: '', shortDescription: '', sku: '' });
  };

  return (
    <Form onSubmit={handleSubmit}  novalidate>
      <Row>
        <Col sm={12} md={6}>
          <Form.Group className='from-group mb-3'>
            <Form.Label>Name *</Form.Label>
            <Form.Control
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </Form.Group>
        </Col>
        <Col sm={12} md={6}>
          <Form.Group className='from-group mb-4'>
            <Form.Label>SKU *</Form.Label>
            <Form.Control
              type="text"
              name="sku"
              value={formData.sku}
              onChange={handleChange}
              required
            />
          </Form.Group>
        </Col>
        <Col sm={12} md={6}>
          <Form.Group className='from-group mb-4'>
            <Form.Label>Brand</Form.Label>
            <Form.Control
              as="select"
              name="brand"
              value={formData.brand}
              onChange={handleChange}
            >
              <option value="">Select Brand</option>
              <option value="Apple">Apple</option>
              <option value="Vivo">Vivo</option>
              <option value="Samsung">Samsung</option>
              <option value="Lenovo">Lenovo</option>
              <option value="JBL">JBL</option>
              <option value="Boat">Boat</option>
              <option value="Boult">Boult</option>
              <option value="ZEBRONICS">ZEBRONICS</option>
              <option value="Sony">Sony</option>
              <option value="Noise">Noise</option>
              <option value="pTron">pTron</option>
              <option value="Dell">Dell</option>
              <option value="HP">HP</option>
              <option value="RealMi">RealMi</option>
              <option value="MI">MI</option>
              <option value="PHILIPS">PHILIPS</option>
              <option value="acr">acr</option>
              <option value="TCL">TCL</option>
              <option value="TVS">TVS</option>
              <option value="Seagate">Seagate</option>
              <option value="Logitech">Logitech</option>
              <option value="Razer">Razer</option>
              <option value="LG">LG</option>
            </Form.Control>
          </Form.Group>
        </Col>
        <Col sm={12} md={6}>
        <Form.Group className='from-group mb-4'>
          <Form.Label>Category</Form.Label>
          <Form.Control
            type="text"
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          />
        </Form.Group>
        </Col>
        <Col sm={12} md={6}>
          <Form.Group className='from-group mb-4'>
            <Form.Label>Price ($)</Form.Label>
            <Form.Control
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              required
              step="0.01"
            />
          </Form.Group>
        </Col>
        <Col sm={12} md={6}>
          <Form.Group className='from-group mb-4'>
            <Form.Label>Quantity</Form.Label>
            <Form.Control
              type="number"
              name="quantity"
              value={formData.quantity}
              onChange={handleChange}
              required
            />
          </Form.Group>
        </Col>
        <Col sm={12} md={6}>
          <Form.Group className='from-group mb-4'>
            <Form.Label>Connectivity</Form.Label>
            <Form.Control
              as="select"
              name="connectivity"
              value={formData.connectivity}
              onChange={handleChange}
            >
              <option value="">Select Connectivity</option>
              <option value="Wired">Wired</option>
              <option value="Wireless">Wireless</option>
            </Form.Control>
          </Form.Group>
        </Col>
        <Col sm={12} md={6}>
          <Form.Group className='from-group mb-4'>
            <Form.Label>Customer Review (Rating)</Form.Label>
            <Form.Control
              type="number"
              name="rating"
              value={formData.rating}
              onChange={handleChange}
              min="0"
              max="5"
            />
          </Form.Group>
        </Col>
        <Col sm={12}>
          <Form.Group className='from-group mb-4'>
            <Form.Label>Short Description</Form.Label>
            <Form.Control
              as="textarea"
              name="shortDescription"
              value={formData.shortDescription}
              onChange={handleChange}
              rows={3}
            />
          </Form.Group>
        </Col>
      </Row>
      <Button variant="primary" type="submit">
        {item ? 'Update' : 'Add'} Product
      </Button>
    </Form>
  );
};

export default InventoryForm;
