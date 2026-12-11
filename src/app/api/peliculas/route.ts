import { NextResponse } from "next/server";
import { peliculas } from "@/lib/peliculas";

// Obtener todas las películas
export async function GET() {
  return NextResponse.json(peliculas, {
    status: 200,
  });
}