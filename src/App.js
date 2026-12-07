import { useEffect, useState } from 'react';
import './App.css';
import moviesData from './data/movies';
import Header from './components/Header';
import Banner from './components/Banner';
import MovieList from './components/MovieList';
import MyTickets from './components/MyTickets';
import Footer from './components/Footer';

function App() {
  const [movies, setMovies] = useState(moviesData);
  const [tickets, setTickets] = useState([]);

  const totalTickets = tickets.reduce((total, ticket) => total + ticket.quantity, 0);

  useEffect(() => {
    document.title = 'Cinema Ticket';
  }, []);

  const buyTicket = (movie) => {
    if (movie.availableTickets === 0) return;

    setMovies((prevMovies) =>
      prevMovies.map((item) =>
        item.id === movie.id
          ? {
              ...item,
              availableTickets: item.availableTickets - 1,
              soldTickets: item.soldTickets + 1,
            }
          : item
      )
    );

    setTickets((prevTickets) => {
      const existingTicket = prevTickets.find((ticket) => ticket.id === movie.id);
      if (existingTicket) {
        return prevTickets.map((ticket) =>
          ticket.id === movie.id
            ? { ...ticket, quantity: ticket.quantity + 1 }
            : ticket
        );
      }
      return [...prevTickets, { ...movie, quantity: 1 }];
    });
  };

  return (
    <div>
      <Header totalTickets={totalTickets} />
      <main>
        <Banner />
        <MovieList movies={movies} onBuy={buyTicket} />
        <MyTickets tickets={tickets} />
      </main>
      <Footer />
    </div>
  );
}

export default App;
