import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the portfolio projects link', () => {
  render(<App />);
  const linkElement = screen.getByRole('link', {name: 'Projects'});
  expect(linkElement).toHaveAttribute('href', '#projects');
});
