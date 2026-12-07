import { Col, Container, Row } from 'react-bootstrap';

function Footer() {
  return (
    <footer className="bg-dark text-light py-4 mt-5">
      <Container>
        <Row className="gy-3">
          <Col md={6}>
            <h5 className="fw-bold">CINEMA TICKET</h5>
            <p className="mb-1">Contact: support@cinematicket.vn | Hotline: 1900 1234</p>
            <p className="mb-0 text-secondary">
             2026 CINEMA TICKET.
            </p>
          </Col>
          <Col md={6} className="text-md-end">
            <h6 className="fw-bold">Student Information</h6>
            <p className="mb-1">Student Name: Pham Tu</p>
            <p className="mb-1">Student ID: HE194035 | Class Name: SE1234</p>
            <p className="mb-0">Email: phamtun3112@gmail.com</p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}

export default Footer;
