import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const { productId, warehouseId, quantity } = body;

    const inventory = await prisma.inventory.findFirst({
      where: {
        productId,
        warehouseId,
      },
    });

    if (!inventory) {
      return NextResponse.json(
        { error: "Inventory not found" },
        { status: 404 }
      );
    }

    const availableStock =
      inventory.totalStock - inventory.reservedStock;

    if (availableStock < quantity) {
      return NextResponse.json(
        { error: "Insufficient stock" },
        { status: 409 }
      );
    }

    const reservation = await prisma.reservation.create({
      data: {
        productId,
        warehouseId,
        quantity,
        expiresAt: new Date(Date.now() + 15 * 60 * 1000),
      },
    });

    await prisma.inventory.update({
      where: {
        id: inventory.id,
      },
      data: {
        reservedStock: {
          increment: quantity,
        },
      },
    });

    return NextResponse.json({
      message: "Reservation successful",
      reservation,
    });
  } catch (error) {
  console.log("ERROR:", error);

  return NextResponse.json(
    {
      error: "Reservation failed",
      details: String(error),
    },
    { status: 500 }
  );
}
}