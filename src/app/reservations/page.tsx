"use client";

import { useEffect, useState } from "react";

export default function ReservationsPage() {

  const [reservations, setReservations] = useState<any[]>([]);

  async function fetchReservations() {

    const res = await fetch("/api/reservations");

    const data = await res.json();

    if (Array.isArray(data)) {
      setReservations(data);
    }
  }

  

  async function confirmReservation(id: string) {

    await fetch(`/api/reservations/${id}/confirm`, {
      method: "POST",
    });

    fetchReservations();
  }

  async function cancelReservation(id: string) {

    await fetch(`/api/reservations/${id}/release`, {
      method: "POST",
    });

    fetchReservations();
  }

  function getRemainingTime(expiresAt: string) {

    const total =
      new Date(expiresAt).getTime() - new Date().getTime();

    if (total <= 0) {
      return "Expired";
    }

    const minutes =
      Math.floor(total / 1000 / 60);

    const seconds =
      Math.floor((total / 1000) % 60);

    return `${minutes}m ${seconds}s`;
  }

  return (
    <div className="min-h-screen bg-black text-white p-8">

      <h1 className="text-5xl font-bold mb-10">
        Reservations
      </h1>

      <div className="space-y-6">
{reservations.length === 0 && (
  <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-10 text-center">
    <h2 className="text-3xl font-bold">
      No Reservations Found
    </h2>

    <p className="text-zinc-400 mt-3">
      Reserve products to see them here
    </p>
  </div>
)}
        {reservations.map((reservation) => (

          <div
            key={reservation.id}
            className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8"
          >

            <div className="flex justify-between items-start">

              <div>

                <h2 className="text-3xl font-bold">
                  {reservation.product.name}
                </h2>

                <p className="text-zinc-400 mt-2">
                  {reservation.warehouse.name}
                </p>

                <p className="mt-4">
                  Quantity:
                  {" "}
                  {reservation.quantity}
                </p>

                <p className="mt-2">
                  Status:
                  {" "}
                  <span
  className={`px-4 py-1 rounded-full text-sm font-bold
  ${
    reservation.status === "CONFIRMED"
      ? "bg-green-500/20 text-green-400"
      : reservation.status === "PENDING"
      ? "bg-yellow-500/20 text-yellow-400"
      : "bg-red-500/20 text-red-400"
  }`}
>
  {reservation.status}
</span>
                </p>

                <p className="mt-2 text-yellow-400 font-semibold">
                  Expires In:
                  {" "}
                  {getRemainingTime(
                    reservation.expiresAt
                  )}
                </p>

              </div>

              {reservation.status === "PENDING" && (

                <div className="flex gap-4">

                  <button
                    onClick={() =>
                      confirmReservation(
                        reservation.id
                      )
                    }
                    className="bg-green-600 hover:bg-green-500 px-5 py-3 rounded-2xl"
                  >
                    Confirm
                  </button>

                  <button
                    onClick={() =>
                      cancelReservation(
                        reservation.id
                      )
                    }
                    className="bg-red-600 hover:bg-red-500 px-5 py-3 rounded-2xl"
                  >
                    Cancel
                  </button>

                </div>

              )}

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}