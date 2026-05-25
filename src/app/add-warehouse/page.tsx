"use client";

import { useState } from "react";

export default function AddWarehousePage() {

  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: any) {

    e.preventDefault();

    const res = await fetch("/api/add-warehouse", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        location,
      }),
    });

    const data = await res.json();

    setMessage(data.message);

    setName("");
    setLocation("");

    setTimeout(() => {
      setMessage("");
    }, 2000);
  }

  return (
    <div className="min-h-screen bg-black text-white p-10">

      <h1 className="text-5xl font-bold mb-10">
        Add Warehouse
      </h1>

      {message && (
        <div className="bg-green-500/20 border border-green-500 text-green-300 px-5 py-4 rounded-2xl mb-6">
          {message}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 max-w-2xl space-y-6"
      >

        <div>

          <label className="block mb-2 text-zinc-400">
            Warehouse Name
          </label>

          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full bg-zinc-950 border border-zinc-700 rounded-2xl px-4 py-3 outline-none"
          />

        </div>

        <div>

          <label className="block mb-2 text-zinc-400">
            Location
          </label>

          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            required
            className="w-full bg-zinc-950 border border-zinc-700 rounded-2xl px-4 py-3 outline-none"
          />

        </div>

        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-500 px-6 py-3 rounded-2xl"
        >
          Add Warehouse
        </button>

      </form>

    </div>
  );
}