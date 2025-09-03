/*
  CsvUpload Component
  Purpose: React component for uploading and previewing CSV files (tasks, employees, instruments).
  Structure: File input, validation, preview table, accessible and styled with Tailwind CSS.
*/

import React, { useRef, useState } from "react";

/**
 * CsvUpload component for uploading and previewing CSV files.
 * @param {Object} props
 * @param {string} props.label - Label for the file input.
 * @param {function} props.onFileLoaded - Callback when a valid CSV file is loaded.
 * @returns {JSX.Element}
 */
export default function CsvUpload({ label, onFileLoaded }) {
  const fileInputRef = useRef(null);
  const [preview, setPreview] = useState([]);
  const [error, setError] = useState("");

  /**
   * Handles file selection and reads CSV content.
   * @param {Event} e - File input change event.
   */
  const handleFileChange = (e) => {
    setError("");
    const file = e.target.files[0];
    if (!file) return;
    if (!file.name.endsWith(".csv")) {
      setError("Only CSV files are allowed.");
      return;
    }
    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target.result;
      const rows = text.split("\n").map((row) => row.split(","));
      setPreview(rows.slice(0, 6)); // Preview first 5 rows + header
      if (onFileLoaded) onFileLoaded(file, rows);
    };
    reader.onerror = () => setError("Failed to read file.");
    reader.readAsText(file);
  };

  return (
    <div className="my-4 w-full max-w-xl">
      <label className="block font-semibold mb-2" htmlFor={label}>{label}</label>
      <input
        ref={fileInputRef}
        id={label}
        type="file"
        accept=".csv"
        className="block w-full text-sm text-gray-700 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
        onChange={handleFileChange}
        aria-label={label}
      />
      {error && <p className="text-red-600 mt-2" role="alert">{error}</p>}
      {preview.length > 0 && (
        <div className="overflow-x-auto mt-4 border rounded bg-white">
          <table className="min-w-full text-xs">
            <thead>
              <tr>
                {preview[0].map((col, idx) => (
                  <th key={idx} className="px-2 py-1 border-b bg-gray-100 text-left">{col}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {preview.slice(1).map((row, i) => (
                <tr key={i}>
                  {row.map((cell, j) => (
                    <td key={j} className="px-2 py-1 border-b">{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <p className="text-xs text-gray-500 mt-2">Previewing first 5 rows.</p>
        </div>
      )}
    </div>
  );
}
