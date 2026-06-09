import React from 'react';
import { Card, Button } from 'react-bootstrap';

function ProductCard({ product, onAddToCart }) {
  return (
    <Card className="h-100 shadow-sm border-0">
      <div className="overflow-hidden" style={{ height: '280px' }}>
        <Card.Img
          variant="top"
          src={product.image}
          alt={product.name}
          style={{ objectFit: 'cover', height: '100%', width: '100%' }}
        />
      </div>
      <Card.Body className="d-flex flex-column">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <Card.Title className="fs-6 fw-bold mb-0">{product.name}</Card.Title>
          <span className="badge bg-light text-dark">{product.category}</span>
        </div>
        <Card.Text className="text-muted small flex-grow-1">
          {product.description}
        </Card.Text>
        <div className="d-flex justify-content-between align-items-center mt-auto">
          <span className="fs-5 fw-bold text-danger">${product.price.toFixed(2)}</span>
          <Button
            variant="outline-dark"
            size="sm"
            onClick={() => onAddToCart(product)}
            className="d-flex align-items-center gap-1"
          >
            <i className="bi bi-cart-plus"></i> Add
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}

export default ProductCard;