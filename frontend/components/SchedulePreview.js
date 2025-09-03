/*
  SchedulePreview Component
  Purpose: Displays a table or visualization of the optimized laboratory schedule.
  Structure: Receives schedule data as props and renders an accessible table.
*/

import React from "react";

/**
 * SchedulePreview component for displaying the optimized schedule.
 * @param {Object} props
 * @param {Array} props.schedule - Array of scheduled tasks.
 * @returns {JSX.Element}
 */
export default function SchedulePreview({ schedule }) {
  if (!schedule || schedule.length === 0) {
    return <p className="text-gray-500 mt-8">No schedule to display.</p>;
  }
  return (
    <div className="overflow-x-auto mt-8 border rounded bg-white">
      <table className="min-w-full text-xs">
        <thead>
          <tr>
            <th className="px-2 py-1 border-b bg-gray-100 text-left">Task</th>
            <th className="px-2 py-1 border-b bg-gray-100 text-left">Employee</th>
            <th className="px-2 py-1 border-b bg-gray-100 text-left">Instrument</th>
            <th className="px-2 py-1 border-b bg-gray-100 text-left">Start</th>
            <th className="px-2 py-1 border-b bg-gray-100 text-left">End</th>
          </tr>
        </thead>
        <tbody>
          {schedule.map((item, i) => (
            <tr key={i}>
              <td className="px-2 py-1 border-b">{item.task_name}</td>
              <td className="px-2 py-1 border-b">{item.employee_name}</td>
              <td className="px-2 py-1 border-b">{item.instrument_name}</td>
              <td className="px-2 py-1 border-b">{item.start_time}</td>
              <td className="px-2 py-1 border-b">{item.end_time}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
