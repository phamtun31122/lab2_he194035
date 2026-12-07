import { Badge, Button, Card } from 'react-bootstrap';

function MovieCard({ movie, onBuy }) {
  const isOutOfStock = movie.availableTickets === 0;

  return (
    <Card className="h-100">
      <Card.Img
        variant="top"
        src={movie.image}
        alt={movie.name}
        className="movie-card-img"
      />
      <Card.Body className="d-flex flex-column">
        <Card.Title>{movie.name}</Card.Title>
        <Card.Text className="text-muted">{movie.genre}</Card.Text>
        <Card.Text className="mb-1">Price: {movie.price} VND</Card.Text>
        <Card.Text className="mb-1">Available Tickets: {movie.availableTickets}</Card.Text>
        <Card.Text className="mb-2">Sold Tickets: {movie.soldTickets}</Card.Text>
        <div className="mb-3">
          <Badge bg={isOutOfStock ? 'danger' : 'success'}>
            {isOutOfStock ? 'OUT OF STOCK' : 'AVAILABLE'}
          </Badge>
        </div>

        <Button
          variant={isOutOfStock ? 'secondary' : 'primary'}
          className="mt-auto"
          disabled={isOutOfStock}
          onClick={() => onBuy(movie)}
        >
          Buy Ticket
        </Button>
      </Card.Body>
    </Card>
  );
}

export default MovieCard;
