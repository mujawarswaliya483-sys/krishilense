import '@testing-library/jest-dom';
import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import App from '../App.jsx';

describe('KrishiLens Prototype Integration', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('renders KrishiLens brand and empty auth inputs on initial load', () => {
    render(<App />);
    const brands = screen.getAllByText(/Krishi/i);
    expect(brands.length).toBeGreaterThan(0);

    const nameInput = screen.getByPlaceholderText(/Enter your full name/i) as HTMLInputElement;
    const mobileInput = screen.getByPlaceholderText(/Enter your mobile number/i) as HTMLInputElement;
    expect(nameInput.value).toBe('');
    expect(mobileInput.value).toBe('');
  });

  it('allows entering farmer details and advancing to welcome screen', () => {
    render(<App />);
    fireEvent.change(screen.getByPlaceholderText(/Enter your full name/i), { target: { value: 'Suresh' } });
    fireEvent.change(screen.getByPlaceholderText(/Enter your mobile number/i), { target: { value: '9876543210' } });
    fireEvent.click(screen.getByRole('button', { name: /Continue to KrishiLens/i }));

    expect(screen.getByText(/Welcome, Suresh/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Analyze Your Crop/i })).toBeInTheDocument();
  });
});
