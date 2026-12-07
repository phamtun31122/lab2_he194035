import { Container, Table } from 'react-bootstrap';

function MyTickets({ tickets }) {
  return (
    <section id="my-tickets" className="py-4">
      <Container>
        <h2 className="mb-3">My Tickets</h2>

        {tickets.length === 0 ? (
          <p className="text-muted">You have not purchased any tickets yet.</p>
        ) : (
          <Table striped bordered hover responsive>
            <thead>
              <tr>
                <th>#</th>
                <th>Movie Name</th>
                <th>Number of Tickets</th>
                <th>Ticket Price</th>
                <th>Total Price</th>
              </tr>
            </thead>
            <tbody>
              {tickets.map((ticket, index) => (
                <tr key={ticket.id}>
                  <td>{index + 1}</td>
                  <td>{ticket.name}</td>
                  <td>{ticket.quantity}</td>
                  <td>{ticket.price} VND</td>
                  <td>{ticket.quantity * ticket.price} VND</td>
                </tr>
              ))}
            </tbody>
          </Table>
        )}
      </Container>
    </section>
  );
}

export default MyTickets;
