import React from 'react';
import { render, screen } from '@testing-library/react';
import { BrowserRouter as Router } from 'react-router-dom';
import Home from '../pages/Home';
import '@testing-library/jest-dom';

describe('Home', () => {
  it('renders the main heading', () => {
    render(
      <Router>
        <Home />
      </Router>
    );
    expect(screen.getByText(/Welcome to the Bus Tracking System/i)).toBeInTheDocument();
  });

  it('renders the role selection buttons', () => {
    render(
      <Router>
        <Home />
      </Router>
    );
    expect(screen.getByText(/User/i)).toBeInTheDocument();
    expect(screen.getByText(/Conductor/i)).toBeInTheDocument();
    expect(screen.getByText(/Authority/i)).toBeInTheDocument();
  });
});
