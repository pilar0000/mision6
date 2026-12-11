'use client';

import { AlertCircle, RefreshCw } from "lucide-react";

export default function Error({
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">

      <AlertCircle
        size={70}
        className="mb-6 text-cine-rosa"
      />

      <h1 className="text-3xl font-black">
        ¡Se ha interrumpido la emisión!
      </h1>

      <p role="alert" className="mt-4 text-gray-400">
        No hemos podido conectar con la cartelera.
        Inténtalo de nuevo.
      </p>

      <button
        onClick={reset}
        className="mt-8 flex items-center gap-3 rounded-xl bg-cine-violeta px-6 py-3 font-bold text-black"
      >
        <RefreshCw size={18} />
        Reintentar
      </button>

    </main>
  );
}