/*
  Custom 404 Page
  Purpose: User-friendly not found page for Helios frontend.
*/
import React from "react";

export default function Custom404() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
      <h1 className="text-4xl font-bold mb-4">404 — Page Not Found</h1>
      <p className="text-lg text-gray-600 mb-8">Sorry, the page you are looking for does not exist.</p>
      <a href="/" className="text-blue-600 underline">Return to Dashboard</a>
    </main>
  );
}
