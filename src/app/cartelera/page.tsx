import type { Metadata } from "next";
import { Tv, Clock, Calendar } from "lucide-react";
import { obtenerCartelera } from "@/lib/cartelera";

export const metadata: Metadata = {
  title: "Cartelera de televisión | CineVerse",
  description: "Descubre los episodios programados para hoy.",
};

export default async function CarteleraPage() {
  const episodios = await obtenerCartelera();

  return (
    <main className="mx-auto max-w-7xl px-6 py-12">

      <div className="mb-10">

        <div className="mb-4 flex items-center gap-2 text-cine-violeta">
          <Tv size={22} />
          Programación actualizada
        </div>

        <h1 className="text-4xl font-black md:text-6xl">
          Hoy en
          <span className="text-cine-violeta"> televisión.</span>
        </h1>

        <p className="mt-4 text-gray-400">
          Descubre los episodios programados hoy en Estados Unidos.
        </p>

        <p className="mt-4 flex items-center gap-2 text-sm text-cine-rosa">
          <Calendar size={18} />
          {episodios.length} episodios programados
        </p>

      </div>

      {episodios.length === 0 ? (
        <p className="py-16 text-center text-gray-400">
          No hay episodios disponibles para hoy.
        </p>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">

          {episodios.slice(0, 24).map((episodio) => (
            <article
              key={episodio.id}
              className="rounded-2xl border border-white/10 bg-cine-tarjeta p-6 transition hover:border-cine-violeta"
            >
              <Tv className="mb-5 text-cine-violeta" size={30} />

              <h2 className="text-xl font-bold">
                {episodio.show.name}
              </h2>

              <p className="mt-2 text-gray-400">
                {episodio.name}
              </p>

              <p className="mt-3 text-sm text-purple-300">
                Temporada {episodio.season}
                {episodio.number !== null &&
                  ` · Episodio ${episodio.number}`}
              </p>

              <div className="mt-5 flex items-center gap-2 border-t border-white/10 pt-4 text-sm text-gray-400">
                <Clock size={16} />

                {episodio.airtime || "Horario no disponible"}

                <span className="ml-auto">
                  {episodio.show.network?.name || "TV"}
                </span>
              </div>

              <a
                href={episodio.show.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block text-sm text-purple-300 underline"
              >
                Más información en TVmaze
              </a>
            </article>
          ))}

        </div>
      )}

      <p className="mt-10 text-sm text-gray-500">
        Mostramos hasta 24 episodios. Datos proporcionados por{" "}
        <a
          href="https://www.tvmaze.com/"
          className="underline"
          target="_blank"
          rel="noopener noreferrer"
        >
          TVmaze
        </a>.
        Horarios locales de emisión.
      </p>

    </main>
  );
}