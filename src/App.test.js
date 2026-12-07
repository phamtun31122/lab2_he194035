import { render, screen } from '@testing-library/react';
import App from './App';

test('renders cinema ticket app', () => {
  render(<App />);
  expect(screen.getByText('NOW SHOWING')).toBeInTheDocument();
});
