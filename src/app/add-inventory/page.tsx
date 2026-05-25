"use client";

import { useEffect, useState } from "react";

export default function AddInventoryPage() {

  const [products, setProducts] = useState<any[]>([]);
  const [warehouses, setWarehouses] = useState<any[]>([]);

  const [productId, setProductId] = useState("");
  const [warehouseId, setWarehouseId] = useState("");
  const [totalStock, setTotalStock] = useState("");

  const [message, setMessage] = useState("");

  async function fetchData() {

    const productsRes = await fetch("/api/products");
    const productsData = await productsRes.json();

    const warehousesRes = await fetch("/api/warehouses");
    const warehousesData = await warehousesRes.json();

    setProducts(productsData);
    setWarehouses(warehousesData);
  }

  useEffect(() => {
    fetchData();
  }, []);

  async function handleSubmit(e: any) {

    e.preventDefault();

    const res = await fetch("/api/add-inventory", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        productId,
        warehouseId,
        totalStock,
      }),
    });

    const data = await res.json();

    setMessage(data.message);

    setTimeout(() => {
      setMessage("");
    }, 2000);

    setProductId("");
    setWarehouseId("");
    setTotalStock("");
  }

  return (
    <div className="min-h-screen bg-black text-white p-10">

      <h1 className="text-5xl font-bold mb-10">
        Assign Inventory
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
            Product
          </label>

          <select
            value={productId}
            onChange={(e) => setProductId(e.target.value)}
            required
            className="w-full bg-zinc-950 border border-zinc-700 rounded-2xl px-4 py-3"
          >

            <option value="">
              Select Product
            </option>

            {products.map((product) => (
              <option
                key={product.id}
                value={product.id}
              >
                {product.name}
              </option>
            ))}

          </select>

        </div>

        <div>

          <label className="block mb-2 text-zinc-400">
            Warehouse
          </label>

          <select
            value={warehouseId}
            onChange={(e) => setWarehouseId(e.target.value)}
            required
            className="w-full bg-zinc-950 border border-zinc-700 rounded-2xl px-4 py-3"
          >

            <option value="">
              Select Warehouse
            </option>

            {warehouses.map((warehouse) => (
              <option
                key={warehouse.id}
                value={warehouse.id}
              >
                {warehouse.name}
              </option>
            ))}

          </select>

        </div>

        <div>

          <label className="block mb-2 text-zinc-400">
            Total Stock
          </label>

          <input
            type="number"
            value={totalStock}
            onChange={(e) => setTotalStock(e.target.value)}
            required
            className="w-full bg-zinc-950 border border-zinc-700 rounded-2xl px-4 py-3"
          />

        </div>

        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-500 px-6 py-3 rounded-2xl"
        >
          Assign Inventory
        </button>

      </form>

    </div>
  );
}