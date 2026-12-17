import { render, screen } from '@testing-library/react';
import App from './App';

jest.mock('./common/Header', () => function MockHeader() {
  return <div>Planora application</div>;
});

test('renders the application shell', () => {
  render(<App />);
  expect(screen.getByText(/planora application/i)).toBeInTheDocument();
});
