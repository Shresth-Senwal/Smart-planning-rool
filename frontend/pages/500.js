/*
  Custom 500 Page
  Purpose: User-friendly error page for Helios frontend.
*/
import React from "react";

export default function Custom500() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
      <h1 className="text-4xl font-bold mb-4">500 — Server Error</h1>
      <p className="text-lg text-gray-600 mb-8">Sorry, something went wrong on our end.</p>
      <a href="/" className="text-blue-600 underline">Return to Dashboard</a>
    </main>
  );
}
