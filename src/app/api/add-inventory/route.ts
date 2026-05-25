import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req: Request) {

  try {

    const body = await req.json();

    const {
      productId,
      warehouseId,
      totalStock,
    } = body;

    const inventory = await prisma.inventory.create({
      data: {
        productId,
        warehouseId,
        totalStock: Number(totalStock),
      },
    });

    return NextResponse.json({
      message: "Inventory assigned successfully",
      inventory,
    });

  } catch (error) {

    console.log(error);

    return NextResponse.json(
      {
        error: "Failed to assign inventory",
      },
      {
        status: 500,
      }
    );
  }
}