import { Carousel } from 'react-bootstrap';
import banner1 from '../data/banner1.jpg';
import banner2 from '../data/banner2.jpg';
import banner3 from '../data/banner3.jpg';

const slides = [
  {
    image: banner1,
    title: 'DISCOVER YOUR MOVIE',
    description: 'Enjoy the latest movies and exciting cinema experiences.',
  },
  {
    image: banner2,
    title: 'SPECIAL MOVIE TICKET',
    description: 'Get special offers when booking your favorite movie tickets.',
  },
  {
    image: banner3,
    title: 'BOOK YOUR TICKETS NOW',
    description: 'Choose your favorite movie and book your tickets today.',
  },
];

function Banner() {
  return (
    <section id="home">
      <Carousel interval={3000} controls indicators>
        {slides.map((slide, index) => (
          <Carousel.Item key={index}>
            <img
              className="d-block w-100 banner-img"
              src={slide.image}
              alt={slide.title}
            />
            <Carousel.Caption className="banner-caption rounded px-3 py-2">
              <h2 className="fw-bold">{slide.title}</h2>
              <p className="mb-0">{slide.description}</p>
            </Carousel.Caption>
          </Carousel.Item>
        ))}
      </Carousel>
    </section>
  );
}

export default Banner;
