"use client";
import { useState } from "react";

export default function Home() {
  const [message, setMessage] = useState("");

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
    </main>
  );
}
