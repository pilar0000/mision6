import Link from "next/link";
import { Film } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-[75vh] flex-col items-center justify-center px-6 text-center">

      <Film size={70} className="mb-6 text-cine-violeta" />

      <h1 className="text-8xl font-black text-cine-violeta">
        404
      </h1>

      <h2 className="mt-4 text-3xl font-bold">
        ¡Se ha perdido la película!
      </h2>

      <p className="mt-4 text-gray-400">
        No hemos encontrado la película que buscas.
      </p>

      <Link
        href="/peliculas"
        className="mt-8 rounded-xl bg-cine-violeta px-6 py-3 font-bold transition hover:bg-purple-700"
      >
        Volver al catálogo
      </Link>

    </main>
  );
}