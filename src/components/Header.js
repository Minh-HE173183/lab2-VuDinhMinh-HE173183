import { Navbar, Nav, Container, Badge } from 'react-bootstrap';
import { FaShoppingCart } from 'react-icons/fa';

function Header({ cartCount }) {
  return (
    <Navbar bg="dark" variant="dark" expand="lg" sticky="top" className="shadow-sm">
      <Container>
        {/* Logo */}
        <Navbar.Brand href="#home" className="d-flex align-items-center fw-bold fs-5">
          👗 Shop Fashion
        </Navbar.Brand>

        {/* Toggle untuk mobile */}
        <Navbar.Toggle aria-controls="main-navbar" />

        {/* Menu */}
        <Navbar.Collapse id="main-navbar">
          <Nav className="ms-auto me-3 align-items-lg-center gap-2">
            <Nav.Link href="#home">Home</Nav.Link>
            <Nav.Link href="#products">Product</Nav.Link>
            <Nav.Link href="#men">Men</Nav.Link>
            <Nav.Link href="#women">Women</Nav.Link>
            <Nav.Link href="#contact">Contact</Nav.Link>
          </Nav>

          {/* Shopping Cart */}
          <Nav>
            <Nav.Link href="#cart" className="position-relative d-flex align-items-center">
              <FaShoppingCart className="fs-5" />
              <Badge
                bg={cartCount > 0 ? 'danger' : 'secondary'}
                pill
                className="position-absolute top-0 start-100 translate-middle"
                style={{ fontSize: '0.7rem' }}
              >
                {cartCount}
              </Badge>
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;