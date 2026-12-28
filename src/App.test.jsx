import { fireEvent, render, screen } from '@testing-library/react';
import { test, expect } from 'vitest';
import App from './App';

test('renders the portfolio navigation and changes the active link', () => {
  render(<App />);
  const home = screen.getByRole('link', { name: 'Home' });
  const projects = screen.getByRole('link', { name: 'Projects' });
  expect(home).toHaveClass('active');
  expect(projects).toHaveAttribute('href', '#projects');
  fireEvent.click(projects);
  expect(home).not.toHaveClass('active');
  expect(projects).toHaveClass('active');
});
