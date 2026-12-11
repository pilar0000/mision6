export type Episodio = {
  id: number;
  name: string;
  season: number;
  number: number | null;
  airtime: string;
  show: {
    name: string;
    genres: string[];
    url: string;
    network: {
      name: string;
    } | null;
  };
};

// Obtener la programación desde una API externa
export async function obtenerCartelera(): Promise<Episodio[]> {
  const respuesta = await fetch(
    "https://api.tvmaze.com/schedule?country=US",
    {
      cache: "no-store",
    }
  );

  if (!respuesta.ok) {
    throw new Error("No se pudo cargar la cartelera");
  }

  return respuesta.json();
}