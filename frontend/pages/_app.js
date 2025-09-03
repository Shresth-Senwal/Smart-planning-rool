/*
  Helios Custom App
  Purpose: Next.js custom App to include global styles (Tailwind CSS).
  Structure: Imports global CSS for all pages.
*/

import React from "react";
import "../styles/globals.css";
import ErrorBoundary from "../components/ErrorBoundary";

/**
 * Custom App component for Next.js.
 * @param {Object} props
 * @param {Component} props.Component - Active page component.
 * @param {Object} props.pageProps - Props for the page component.
 * @returns {JSX.Element}
 */
export default function App({ Component, pageProps }) {
  return (
    <ErrorBoundary>
      <Component {...pageProps} />
    </ErrorBoundary>
  );
}
