"use client";

import { useState } from "react";

export default function AccessibilityDemo() {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <main className="min-h-screen bg-gray-100 px-6 py-12">
      <article className="mx-auto max-w-xl rounded-xl bg-white p-8 shadow-md">
        <header className="mb-6">
          <p className="mb-2 text-sm font-medium text-blue-600">
            A11y Fundamentals
          </p>

          <h1 className="text-2xl font-bold text-gray-900">
            Accessible Product Card
          </h1>

          <p className="mt-2 text-gray-600">
            A small example demonstrating accessibility in Next.js.
          </p>
        </header>

        <section className="mb-6">
          <h2 className="mb-3 text-lg font-semibold text-gray-900">
            What we are learning
          </h2>

          <ul className="list-disc space-y-1 pl-5 text-gray-600">
            <li>Semantic HTML</li>
            <li>ARIA attributes</li>
            <li>Keyboard navigation</li>
          </ul>
        </section>

        <button
          type="button"
          aria-expanded={showDetails}
          aria-controls="details"
          onClick={() => setShowDetails(!showDetails)}
          className="rounded-md bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          {showDetails ? "Hide Details" : "Show Details"}
        </button>

        {showDetails && (
          <section
            id="details"
            className="mt-6 rounded-lg bg-gray-50 p-4"
          >
            <h2 className="mb-2 font-semibold text-gray-900">
              Additional Details
            </h2>

            <p className="text-gray-600">
              This section demonstrates how ARIA can communicate
              the state of an interactive component.
            </p>
          </section>
        )}
      </article>
    </main>
  );
}
