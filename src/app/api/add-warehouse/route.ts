import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {

    const body = await req.json();

    const { name, location } = body;

    const warehouse = await prisma.warehouse.create({
      data: {
        name,
        location,
      },
    });

    return NextResponse.json({
      message: "Warehouse added successfully",
      warehouse,
    });

  } catch (error) {

    console.log(error);

    return NextResponse.json(
      {
        error: "Failed to add warehouse",
      },
      {
        status: 500,
      }
    );
  }
}