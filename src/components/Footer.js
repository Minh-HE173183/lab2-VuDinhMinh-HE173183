import { Container, Row, Col, Card, Navbar, Badge } from 'react-bootstrap';

function Footer() {
  return (
    <Navbar bg="dark" variant="dark" className="mt-5 py-4">
      <Container>
        <Row className="w-100">
          {/* Student Information Card */}
          <Col lg={6} className="mb-3 mb-lg-0">
            <Card className="bg-secondary text-white border-0 h-100">
              <Card.Body>
                <h5 className="fw-bold mb-3">Student Information</h5>
                
                <div className="mb-2">
                  <span className="fw-bold">Student Name:</span>
                  <p className="mb-0 ms-2">Vũ Đình Minh</p>
                </div>

                <div className="mb-2">
                  <span className="fw-bold">Student ID:</span>
                  <p className="mb-0 ms-2">
                    <Badge bg="danger">HE173183</Badge>
                  </p>
                </div>

                <div className="mb-2">
                  <span className="fw-bold">Class Name:</span>
                  <p className="mb-0 ms-2">
                    <Badge bg="info">SE2004-N</Badge>
                  </p>
                </div>

                <div className="mb-2">
                  <span className="fw-bold">Email Address:</span>
                  <p className="mb-0 ms-2">
                    <a href="mailto:minhvdhe173183@fpt.edu.vn" className="text-light text-decoration-none">
                      minhvdhe173183@fpt.edu.vn
                    </a>
                  </p>
                </div>
              </Card.Body>
            </Card>
          </Col>

          {/* Additional Info */}
          <Col lg={6}>
            <Card className="bg-secondary text-white border-0 h-100">
              <Card.Body>
                <h5 className="fw-bold mb-3">Technical Stack</h5>
                
                <div className="d-flex flex-wrap gap-2">
                  <Badge bg="light" text="dark">React</Badge>
                  <Badge bg="light" text="dark">React Bootstrap</Badge>
                  <Badge bg="light" text="dark">JavaScript</Badge>
                  <Badge bg="light" text="dark">Components</Badge>
                  <Badge bg="light" text="dark">Props</Badge>
                  <Badge bg="light" text="dark">State</Badge>
                  <Badge bg="light" text="dark">Event Handling</Badge>
                  <Badge bg="light" text="dark">Responsive Layout</Badge>
                </div>

                <div className="mt-3">
                  <p className="small text-white-50 mb-0">
                    © 2026 Shop Fashion. Built with React & React Bootstrap.
                  </p>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </Navbar>
  );
}

export default Footer;