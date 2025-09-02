import { NextResponse } from "next/server";

export async function GET() {
  try {
    const res = await fetch(`${process.env.API_URL}/products`);
    const data = await res.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error("Error al conectar con el backend:", error);
    return NextResponse.json(
      { message: "Error al obtener productos" },
      { status: 500 }
    );
  }
}
