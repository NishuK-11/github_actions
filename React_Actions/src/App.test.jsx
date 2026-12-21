
import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';

import App from './App';

describe('React Counter App', () => {

  it('renders the application heading', () => {
    render(<App />);

    expect(
      screen.getByText('React Counter App')
    ).toBeInTheDocument();
  });

  it('shows initial count as zero', () => {
    render(<App />);

    expect(screen.getByText('Count: 0')).toBeInTheDocument();
  });

  it('increments count when button is clicked', () => {
    render(<App />);

    fireEvent.click(screen.getByText('Increment'));

    expect(screen.getByText('Count: 1')).toBeInTheDocument();
  });

  it('decrements count when button is clicked', () => {
    render(<App />);

    fireEvent.click(screen.getByText('Decrement'));

    expect(screen.getByText('Count: -1')).toBeInTheDocument();
  });

  it('resets count to zero', () => {
    render(<App />);

    fireEvent.click(screen.getByText('Increment'));
    fireEvent.click(screen.getByText('Increment'));
    fireEvent.click(screen.getByText('Reset'));

    expect(screen.getByText('Count: 0')).toBeInTheDocument();
  });

});
