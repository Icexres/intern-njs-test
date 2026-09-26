"use client";
import { useState } from "react";

import AccessibilityDemo from "@/components/Accessibility";
import dynamic from "next/dynamic";

const HeavyComponent = dynamic(
  () => import("@/components/HeavyComponent"),
  {
    loading: () => <p>Loading component...</p>,
  }
);

export default function Home() {
  const [message, setMessage] = useState("");
  const [showComponent, setShowComponent] = useState(false);

  function handleClick() {
    setMessage("Welcome! You clicked the button.");
  }

  return (
    <main>
      <h1>Welcome to my Next.js App</h1>

      <p>This is my Week 8 testing practice.</p>

      <button onClick={handleClick}>
        Get Started
      </button>

      {message && <p>{message}</p>}
      <hr />
      <AccessibilityDemo />
      <h1>Code Splitting & Lazy Loading</h1>
            <button onClick={() => setShowComponent(true)}>
        Load Component
      </button>

      {showComponent && <HeavyComponent />}
    </main>
  );
}
