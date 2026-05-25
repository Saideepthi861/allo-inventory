import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const { reservationId } = body;

    const reservation = await prisma.reservation.findUnique({
      where: {
        id: reservationId,
      },
    });

    if (!reservation) {
      return NextResponse.json(
        { error: "Reservation not found" },
        { status: 404 }
      );
    }

    if (reservation.status === "RELEASED") {
      return NextResponse.json(
        { error: "Already released" },
        { status: 400 }
      );
    }

    await prisma.inventory.updateMany({
      where: {
        productId: reservation.productId,
        warehouseId: reservation.warehouseId,
      },
      data: {
        reservedStock: {
          decrement: reservation.quantity,
        },
      },
    });

    const updatedReservation = await prisma.reservation.update({
      where: {
        id: reservationId,
      },
      data: {
        status: "RELEASED",
      },
    });

    return NextResponse.json({
      message: "Reservation released",
      reservation: updatedReservation,
    });

  } catch (error) {
    console.log(error);

    return NextResponse.json(
      { error: "Release failed" },
      { status: 500 }
    );
  }
}