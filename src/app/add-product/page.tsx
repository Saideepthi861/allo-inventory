"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AddProductPage() {

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const [loading, setLoading] = useState(false);

  const router = useRouter();

  async function handleSubmit(e: any) {

    e.preventDefault();

    try {

      setLoading(true);

      const res = await fetch("/api/add-product", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          description,
        }),
      });

      const data = await res.json();

      if (!res.ok) {

        setError(data.error || "Failed to add product");

        setTimeout(() => {
          setError("");
        }, 2000);

        return;
      }

      setMessage(data.message);

      setName("");
      setDescription("");

      setTimeout(() => {

        setMessage("");

        router.push("/products");

      }, 1500);

    } catch (error) {

      console.error(error);

      setError("Something went wrong");

      setTimeout(() => {
        setError("");
      }, 2000);

    } finally {

      setLoading(false);
    }
  }

  return (

    <div className="min-h-screen bg-black text-white p-10">

      <h1 className="text-5xl font-bold mb-10">
        Add Product
      </h1>

      {message && (
        <div className="bg-green-500/20 border border-green-500 text-green-300 px-5 py-4 rounded-2xl mb-6">
          {message}
        </div>
      )}

      {error && (
        <div className="bg-red-500/20 border border-red-500 text-red-300 px-5 py-4 rounded-2xl mb-6">
          {error}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="bg-zinc-900 border border-zinc-800 p-8 rounded-3xl max-w-2xl space-y-6"
      >

        <div>

          <label className="block mb-2 text-zinc-400">
            Product Name
          </label>

          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            placeholder="Enter product name"
            className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-4 py-3 outline-none focus:border-blue-500"
          />

        </div>

        <div>

          <label className="block mb-2 text-zinc-400">
            Description
          </label>

          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            rows={5}
            placeholder="Enter product description"
            className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-4 py-3 outline-none focus:border-blue-500"
          />

        </div>

        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-500 transition-all px-6 py-3 rounded-xl font-semibold disabled:opacity-50"
        >

          {loading ? "Adding..." : "Add Product"}

        </button>

      </form>

    </div>
  );
}