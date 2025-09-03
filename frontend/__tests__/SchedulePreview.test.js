/*
  SchedulePreview Component Tests
  Purpose: Unit tests for SchedulePreview component using React Testing Library.
*/
import React from 'react';
import { render, screen } from '@testing-library/react';
import SchedulePreview from '../components/SchedulePreview';

describe('SchedulePreview', () => {
  it('shows no schedule message when empty', () => {
    render(<SchedulePreview schedule={[]} />);
    expect(screen.getByText(/No schedule to display/i)).toBeInTheDocument();
  });

  it('renders schedule table when data is present', () => {
    const schedule = [
      {
        task_name: 'Task 1',
        employee_name: 'Alice',
        instrument_name: 'Microscope',
        start_time: '2025-07-15T09:00',
        end_time: '2025-07-15T11:00'
      }
    ];
    render(<SchedulePreview schedule={schedule} />);
    expect(screen.getByText('Task 1')).toBeInTheDocument();
    expect(screen.getByText('Alice')).toBeInTheDocument();
    expect(screen.getByText('Microscope')).toBeInTheDocument();
    expect(screen.getByText('2025-07-15T09:00')).toBeInTheDocument();
    expect(screen.getByText('2025-07-15T11:00')).toBeInTheDocument();
  });
});
