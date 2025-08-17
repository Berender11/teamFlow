"use client";
import { useEffect, useState } from "react";

export default function Home() {
  const [status, setStatus] = useState("Loading...");

  useEffect(() => {
    fetch("http://localhost:5000/api/health")
      .then((r) => r.json())
      .then((d) => setStatus(d.status || 'unknown'))
      .catch(() => setStatus("error"));
  }, []);

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold">TeamFlow</h1>
      <p className="mt-2">API status: <span className="font-mono">{status}</span></p>
    </main>
  )
}