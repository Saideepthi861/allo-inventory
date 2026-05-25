import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const { name, description } = body;

    const product = await prisma.product.create({
      data: {
        name,
        description,
      },
    });

    return NextResponse.json({
      message: "Product added successfully",
      product,
    });
  } catch (error) {
    console.log(error);

    return NextResponse.json(
      {
        error: "Failed to add product",
      },
      {
        status: 500,
      }
    );
  }
}