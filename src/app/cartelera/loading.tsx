import { LoaderCircle } from "lucide-react";

export default function Loading() {
  return (
    <main
      role="status"
      className="flex min-h-[70vh] flex-col items-center justify-center"
    >
      <LoaderCircle
        size={60}
        className="mb-6 text-cine-violeta motion-safe:animate-spin"
      />

      <h2 className="text-2xl font-bold">
        Preparando la cartelera...
      </h2>

      <p className="mt-3 text-gray-400">
        Estamos consultando los próximos episodios.
      </p>
    </main>
  );
}