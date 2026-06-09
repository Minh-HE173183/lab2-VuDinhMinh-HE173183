import { Card, Button, Container, Row, Col, Badge } from 'react-bootstrap';
import { FaShoppingCart } from 'react-icons/fa';

function ProductList({ products, onAddToCart }) {
  return (
    <Container className="py-5">
      <h2 className="text-center fw-bold mb-4">Our Products</h2>
      
      <Row xs={1} sm={2} md={3} lg={3} className="g-4">
        {products.map((product) => (
          <Col key={product.id}>
            <Card className="h-100 shadow-sm border-0 position-relative">
              {/* Image Container */}
              <div style={{ height: '280px', overflow: 'hidden' }} className="position-relative">
                <Card.Img
                  variant="top"
                  src={product.image}
                  alt={product.name}
                  style={{ objectFit: 'cover', height: '100%', width: '100%' }}
                />
                
                {/* Status Badge */}
                <Badge
                  bg={product.status === 'In Stock' ? 'success' : 'warning'}
                  className="position-absolute top-0 end-0 m-2"
                  style={{ fontSize: '0.85rem', padding: '6px 10px' }}
                >
                  {product.status}
                </Badge>
              </div>

              {/* Product Info */}
              <Card.Body className="d-flex flex-column">
                <Card.Title className="fs-6 fw-bold mb-2">{product.name}</Card.Title>
                
                <div className="d-flex justify-content-between align-items-center mt-auto">
                  <span className="fs-5 fw-bold text-danger">
                    {product.price.toLocaleString('vi-VN')} ₫
                  </span>
                </div>
              </Card.Body>

              {/* Action Button */}
              <Card.Footer className="bg-white border-top">
                <Button
                  variant="primary"
                  size="sm"
                  className="w-100 fw-bold"
                  onClick={() => onAddToCart(product)}
                >
                  <FaShoppingCart className="me-2" />
                  Add to Cart
                </Button>
              </Card.Footer>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default ProductList;