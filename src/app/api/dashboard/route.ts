import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {

    const products = await prisma.product.count();

    const reservations = await prisma.reservation.count();

    const warehouses = await prisma.warehouse.count();

    const inventory = await prisma.inventory.findMany();

    let totalAvailable = 0;
    let totalReserved = 0;

    inventory.forEach((item) => {
      totalAvailable +=
        item.totalStock - item.reservedStock;

      totalReserved += item.reservedStock;
    });

    return NextResponse.json({
      products,
      reservations,
      warehouses,
      totalAvailable,
      totalReserved,
    });

  } catch (error) {

    console.error(error);

    return NextResponse.json(
      {
        error: "Failed to load dashboard",
      },
      {
        status: 500,
      }
    );
  }
}