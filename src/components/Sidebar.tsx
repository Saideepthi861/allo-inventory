"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  {
    name: "Dashboard",
    href: "/dashboard",
  },
  {
    name: "Products",
    href: "/products",
  },
  {
    name: "Reservations",
    href: "/reservations",
  },
  {
  name: "Add Product",
  href: "/add-product",
},
{
  name: "Add Warehouse",
  href: "/add-warehouse",
},
{
  name: "Assign Inventory",
  href: "/add-inventory",
},
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="w-64 min-h-screen bg-zinc-950 border-r border-zinc-800 p-6">

      <h1 className="text-3xl font-bold text-white mb-10">
        ALLO
      </h1>

      <div className="space-y-3">

        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`block px-4 py-3 rounded-xl transition-all duration-200 ${
              pathname === link.href
                ? "bg-blue-600 text-white"
                : "text-zinc-400 hover:bg-zinc-900 hover:text-white"
            }`}
          >
            {link.name}
          </Link>
        ))}

      </div>
    </div>
  );
}