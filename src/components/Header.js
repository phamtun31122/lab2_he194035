import { Container, Nav, Navbar } from 'react-bootstrap';

function Header({ totalTickets }) {
  return (
    <Navbar bg="dark" variant="dark" expand="lg">
      <Container>
        <Navbar.Brand href="#home">
          CINEMA TICKET: Pham Tu CINEMA
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="main-navbar" />
        <Navbar.Collapse id="main-navbar">
          <Nav className="ms-auto">
            <Nav.Link href="#home">Home</Nav.Link>
            <Nav.Link href="#now-showing">Movies</Nav.Link>
            <Nav.Link href="#now-showing">Now Showing</Nav.Link>
            <Nav.Link href="#coming-soon">Coming Soon</Nav.Link>
            <Nav.Link href="#my-tickets">My Tickets ({totalTickets})</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;
