/*
  Helios Dashboard Page
  Purpose: Next.js page for uploading CSV files and visualizing schedule.
  Structure: Uses CsvUpload component for tasks, employees, and instruments.
*/


import React from "react";
import Head from "next/head";
import CsvUpload from "../components/CsvUpload";
import SchedulePreview from "../components/SchedulePreview";
import { useState } from "react";

/**
 * Helios Dashboard Page
 * Purpose: Upload CSVs, trigger scheduling, and preview results.
 */
export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [instruments, setInstruments] = useState([]);
  const [schedule, setSchedule] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");



  // Helper: Map CSV fields to backend model fields and types
  const csvRowsToObjects = (rows, type) => {
    if (!rows.length) return [];
    const header = rows[0].map(h => h.trim());
    return rows.slice(1)
      .filter(r => r.length && r[0])
      .map((row, idx) => {
        let obj = {};
        // Helper to parse a CSV cell into an array of strings
        const parseStringList = (val) => {
          if (!val || typeof val !== 'string') return [];
          return val.replace(/\"/g, '').split(',').map(s => s.trim()).filter(Boolean);
        };
        // Only allow ISO datetime strings for availability
        const parseAvailabilityList = (val) => {
          if (!val || typeof val !== 'string') return [];
          // Accept only values that look like ISO datetimes (YYYY-MM-DDTHH:MM or similar)
          return val.replace(/\"/g, '').split(',').map(s => s.trim()).filter(s => /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(s));
        };
        if (type === "tasks") {
          const durationVal = row[header.indexOf("estimatedTime")] || row[header.indexOf("duration")];
          const durationNum = Number(durationVal);
          // Skip rows with missing, non-numeric, or non-positive duration
          if (!durationVal || isNaN(durationNum) || durationNum <= 0) return null;
          obj = {
            id: idx + 1,
            name: row[header.indexOf("title")] || row[header.indexOf("name")] || `Task ${idx + 1}`,
            duration: durationNum,
            required_instruments: parseStringList(row[header.indexOf("requiredSkills")] || row[header.indexOf("required_instruments")] || ""),
          };
        } else if (type === "employees") {
          obj = {
            id: idx + 1,
            name: row[header.indexOf("name")],
            skills: parseStringList(row[header.indexOf("skills")] || ""),
            availability: parseAvailabilityList(row[header.indexOf("availability")] || ""),
          };
        } else if (type === "instruments") {
          obj = {
            id: idx + 1,
            name: row[header.indexOf("name")],
            type: row[header.indexOf("type")],
            availability: parseAvailabilityList(row[header.indexOf("availability")] || ""),
          };
        }
        return obj;
      }).filter(Boolean);
  };

  // Handles CSV file load and updates state with mapped objects
  const handleCsv = (type) => (file, rows) => {
    const objects = csvRowsToObjects(rows, type);
    if (type === "tasks") setTasks(objects);
    if (type === "employees") setEmployees(objects);
    if (type === "instruments") setInstruments(objects);
  };

  // Calls backend API to schedule tasks
  const handleSchedule = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("http://localhost:8000/schedule", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tasks, employees, instruments })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || "Scheduling failed");
      setSchedule(data.schedule || []);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Head>
        <title>Helios Laboratory Scheduling Tool</title>
        <meta name="description" content="Upload laboratory data and visualize schedules." />
      </Head>
      <main className="min-h-screen bg-gray-50 flex flex-col items-center py-8">
        <h1 className="text-3xl font-bold mb-6">Helios Laboratory Scheduling Tool</h1>
        <section className="w-full max-w-2xl space-y-6">
          <CsvUpload label="Upload Tasks CSV" onFileLoaded={handleCsv("tasks")} />
          <CsvUpload label="Upload Employees CSV" onFileLoaded={handleCsv("employees")} />
          <CsvUpload label="Upload Instruments CSV" onFileLoaded={handleCsv("instruments")} />
        </section>
        <button
          className="mt-8 px-6 py-2 bg-blue-600 text-white rounded font-semibold disabled:opacity-50"
          onClick={handleSchedule}
          disabled={loading || !tasks.length || !employees.length || !instruments.length}
          aria-busy={loading}
        >
          {loading ? "Scheduling..." : "Generate Schedule"}
        </button>
        {error && <p className="text-red-600 mt-4" role="alert">{error}</p>}
        <SchedulePreview schedule={schedule} />
        {/* TODO: Add Framer Motion animations */}
      </main>
    </>
  );
}
