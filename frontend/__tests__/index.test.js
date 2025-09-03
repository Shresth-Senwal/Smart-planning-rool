/*
  Dashboard Page Tests
  Purpose: Basic render test for the dashboard page.
*/
import React from 'react';
import { render, screen } from '@testing-library/react';
import Dashboard from '../pages/index';

describe('Dashboard', () => {
  it('renders dashboard title', () => {
    render(<Dashboard />);
    expect(screen.getByText(/Helios Laboratory Scheduling Tool/i)).toBeInTheDocument();
  });
});
