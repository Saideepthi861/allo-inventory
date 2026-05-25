"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
} from "recharts";

import { useEffect, useState } from "react";

export default function DashboardPage() {

  const [data, setData] = useState<any>(null);

  async function fetchDashboard() {

    const res = await fetch("/api/dashboard");

    const result = await res.json();

    setData(result);
  }

  useEffect(() => {
    fetchDashboard();
  }, []);

  if (!data) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center text-3xl">
        Loading Dashboard...
      </div>
    );
  }

  const inventoryData = [
    {
      name: "Products",
      value: data.products,
    },
    {
      name: "Reservations",
      value: data.reservations,
    },
    {
      name: "Warehouses",
      value: data.warehouses,
    },
  ];

  const stockData = [
    {
      name: "Available",
      value: data.totalAvailable,
    },
    {
      name: "Reserved",
      value: data.totalReserved,
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white p-8">

      <h1 className="text-5xl font-bold mb-10">
        Inventory Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">

        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">

          <p className="text-zinc-400 mb-3">
            Total Products
          </p>

          <h2 className="text-5xl font-bold">
            {data.products}
          </h2>

        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">

          <p className="text-zinc-400 mb-3">
            Reservations
          </p>

          <h2 className="text-5xl font-bold">
            {data.reservations}
          </h2>

        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">

          <p className="text-zinc-400 mb-3">
            Warehouses
          </p>

          <h2 className="text-5xl font-bold">
            {data.warehouses}
          </h2>

        </div>

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">

          <h2 className="text-3xl font-bold mb-8">
            Inventory Analytics
          </h2>

          <div className="h-[350px]">

            <ResponsiveContainer width="100%" height="100%">

              <BarChart data={inventoryData}>

                <XAxis dataKey="name" />

                <YAxis />

                <Tooltip />

                <Bar
                  dataKey="value"
                  radius={[10, 10, 0, 0]}
                />

              </BarChart>

            </ResponsiveContainer>

          </div>

        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">

          <h2 className="text-3xl font-bold mb-8">
            Stock Distribution
          </h2>

          <div className="h-[350px]">

            <ResponsiveContainer width="100%" height="100%">

              <PieChart>

                <Pie
                  data={stockData}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={120}
                  label
                />

                <Tooltip />

              </PieChart>

            </ResponsiveContainer>

          </div>

        </div>

      </div>

    </div>
  );
}