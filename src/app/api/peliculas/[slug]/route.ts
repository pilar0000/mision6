import { NextResponse } from "next/server";
import { obtenerPelicula } from "@/lib/peliculas";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const pelicula = obtenerPelicula(slug);

  // Comprobamos si la película existe
  if (!pelicula) {
    return NextResponse.json(
      { error: "Película no encontrada" },
      { status: 404 }
    );
  }

  return NextResponse.json(pelicula, {
    status: 200,
  });
}