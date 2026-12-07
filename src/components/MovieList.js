import { Col, Container, Row } from 'react-bootstrap';
import MovieCard from './MovieCard';

function MovieList({ movies, onBuy }) {
  return (
    <section id="now-showing" className="py-5">
      <Container>
        <h2 className="fw-bold text-center mb-4">NOW SHOWING</h2>
        <Row className="g-4">
          {movies.map((movie) => (
            <Col key={movie.id} xs={12} sm={6} lg={4}>
              <MovieCard movie={movie} onBuy={onBuy} />
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default MovieList;
