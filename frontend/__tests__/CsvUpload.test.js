/*
  CsvUpload Component Tests
  Purpose: Unit tests for CsvUpload component using React Testing Library.
*/
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import CsvUpload from '../components/CsvUpload';

describe('CsvUpload', () => {
  it('renders file input and label', () => {
    render(<CsvUpload label="Upload Tasks CSV" onFileLoaded={jest.fn()} />);
    expect(screen.getByLabelText(/Upload Tasks CSV/i)).toBeInTheDocument();
  });

  it('shows error for non-CSV file', () => {
    render(<CsvUpload label="Upload Tasks CSV" onFileLoaded={jest.fn()} />);
    const input = screen.getByLabelText(/Upload Tasks CSV/i);
    const file = new File(['test'], 'test.txt', { type: 'text/plain' });
    fireEvent.change(input, { target: { files: [file] } });
    expect(screen.getByRole('alert')).toHaveTextContent(/Only CSV files are allowed/i);
  });
});
