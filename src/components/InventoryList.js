// src/components/InventoryList.js
import React from 'react';
import { Card, Button, Row, Col, Badge } from 'react-bootstrap';

const InventoryList = ({ items, onEdit, onDelete, isAdmin }) => {
  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<i key={i} className="bi bi-star-fill text-warning"></i>); // Full star
    }

    if (hasHalfStar) {
      stars.push(<i key="half" className="bi bi-star-half text-warning"></i>); // Half star
    }

    const emptyStars = 5 - stars.length;
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<i key={`empty-${i}`} className="bi bi-star text-warning"></i>); // Empty star
    }
    return stars;
  };

  return (
    <Row xs={1} sm={2} md={3} lg={4} className="g-4 mb-5"> {/* Adjusted for 4 items per row */}
      {items.map(item => (
        <Col key={item.id} className="d-flex">
          <Card className="h-100 shadow-sm w-100 position-relative">
            {item.isNewArrival && item.quantity > 0 && (
              <Badge bg="success" className="position-absolute top-0 start-0 m-2">New Arrival</Badge>
            )}
            {item.quantity === 0 && (
              <Badge bg="danger" className="position-absolute top-0 end-0 m-2">Out of Stock</Badge>
            )}
            <Card.Img variant="top" src={`https://placehold.co/375x250?text=${item.name.replace(' ', '+')}`} />
            <Card.Body className="d-flex flex-column">
              <h4 className='card-title'>{item.name}</h4>
              <Card.Text>Quantity: {item.quantity}</Card.Text>
              {item.brand && <Card.Text>Brand: {item.brand}</Card.Text>}
              {item.price && <Card.Text>Price: ${item.price}</Card.Text>}
              {item.category && <Card.Text>Category: {item.category}</Card.Text>}
              {item.shortDescription && <Card.Text><small>{item.shortDescription}</small></Card.Text>}
              {item.sku && <Card.Text>SKU: {item.sku}</Card.Text>}
              {/* Removed Connectivity: {item.connectivity} */}
              {item.rating !== undefined && <Card.Text>Rating: {renderStars(item.rating)}</Card.Text>}
              {isAdmin && (
                <div className="mt-auto">
                  <Button variant="warning" onClick={() => onEdit(item)} className="w-100 mb-2">Edit</Button>
                  <Button variant="danger" onClick={() => onDelete(item.id)} className="w-100">Delete</Button>
                </div>
              )}
            </Card.Body>
          </Card>
        </Col>
      ))}
    </Row>
  );
};

export default InventoryList;
