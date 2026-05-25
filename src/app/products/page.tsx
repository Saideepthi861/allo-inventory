"use client";

import { useEffect, useState } from "react";

export default function ProductsPage() {

  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function fetchProducts() {
    const res = await fetch("/api/products");
    const data = await res.json();

    setProducts(data);
  }

  useEffect(() => {
    fetchProducts();
  }, []);

  async function reserveProduct(
    productId: string,
    warehouseId: string
  ) {
    try {

      setLoading(true);

      const res = await fetch("/api/reserve", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          productId,
          warehouseId,
          quantity: 1,
        }),
      });

      const data = await res.json();

      if (!res.ok) {

        setError(data.error || "Reservation failed");

        setTimeout(() => {
          setError("");
        }, 2000);

        setMessage("");

        return;
      }

      setMessage("Reservation successful!");

      setTimeout(() => {
        setMessage("");
      }, 2000);

      setError("");

      fetchProducts();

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
  async function deleteProduct(productId: string) {

  const res = await fetch("/api/delete-product", {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      productId,
    }),
  });

  const data = await res.json();

  setMessage(data.message);

  setTimeout(() => {
    setMessage("");
  }, 2000);

  fetchProducts();
}

  return (
    <div className="min-h-screen bg-black text-white p-8">

      <h1 className="text-5xl font-bold mb-10">
        Products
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

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {products.map((product) => (

          <div
            key={product.id}
            className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6"
          >

            <div className="flex justify-between items-start">

  <div>

    <h2 className="text-4xl font-bold">
      {product.name}
    </h2>

    <p className="text-zinc-400 mt-3">
      {product.description}
    </p>

  </div>

  <button
    onClick={() => deleteProduct(product.id)}
    className="bg-red-600 hover:bg-red-500 px-4 py-2 rounded-xl text-sm"
  >
    Delete
  </button>

</div>

            

            <div className="mt-6 space-y-4">

              {product.inventories.length > 0 ? (

                product.inventories.map((inventory: any) => {

                  const available =
                    inventory.totalStock -
                    inventory.reservedStock;

                  return (

                    <div
                      key={inventory.id}
                      className="bg-zinc-950 rounded-2xl p-5 flex justify-between items-center border border-zinc-800"
                    >

                      <div>

                        <h3 className="font-bold text-2xl">
                          Warehouse Stock
                        </h3>

                        <p className="text-zinc-400 mt-1">
                          Available: {available}
                        </p>

                      </div>

                      <button
                        onClick={() =>
                          reserveProduct(
                            product.id,
                            inventory.warehouseId
                          )
                        }
                        disabled={loading || available <= 0}
                        className="bg-blue-600 hover:bg-blue-500 disabled:bg-zinc-700 px-6 py-3 rounded-2xl"
                      >
                        {available <= 0
                          ? "Out of Stock"
                          : "Reserve"}
                      </button>

                    </div>

                  );
                })

              ) : (

                <div className="bg-zinc-950 rounded-2xl p-6 border border-zinc-800">

                  <p className="text-yellow-400">
                    No inventory assigned yet
                  </p>

                </div>

              )}

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}