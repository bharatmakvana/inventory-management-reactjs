import React from 'react'
import { Container, Row, Col } from 'react-bootstrap';
import InventoryForm from '../components/InventoryForm';
import { useNavigate, useLocation } from 'react-router-dom';

const AddProduct = ({ onAddItem }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const itemToEdit = location.state?.item;

  const handleSubmit = (item) => {
    onAddItem(item);
    navigate('/admin'); // Redirect to admin page after adding
  };

  return (
    <div className='add-form-list'>
      <Row>
        <Col sm={12}>
          <div className="card">
            <div className="card-header d-flex justify-content-between">
              <div className="header-title">
                <h4 className="card-title">{itemToEdit ? 'Edit Product' : 'Add New Product'}</h4>
              </div>
            </div>
            <div className="card-body">
              <InventoryForm onSubmit={handleSubmit} item={itemToEdit} />
            </div>
          </div>
        </Col>
      </Row>
    </div>
  )
}

export default AddProduct;