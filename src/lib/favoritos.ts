import { useSyncExternalStore } from "react";

const CLAVE = "cineverse-favoritos";
const EVENTO = "favoritos-actualizados";

// Leer los datos guardados
function leerDatos(): string {
  try {
    return localStorage.getItem(CLAVE) ?? "[]";
  } catch {
    return "[]";
  }
}

// Valor inicial durante el renderizado en servidor
function datosServidor(): string {
  return "[]";
}

// Escuchar los cambios de favoritos
function suscribir(callback: () => void) {
  window.addEventListener(EVENTO, callback);
  window.addEventListener("storage", callback);

  return () => {
    window.removeEventListener(EVENTO, callback);
    window.removeEventListener("storage", callback);
  };
}

// Convertir los datos JSON en un array
export function obtenerFavoritos(): string[] {
  return JSON.parse(leerDatos());
}

// Hook personalizado para sincronizar los favoritos
export function useFavoritos(): string[] {
  const datos = useSyncExternalStore(
    suscribir,
    leerDatos,
    datosServidor
  );

  return JSON.parse(datos);
}

// Añadir o eliminar una película
export function alternarFavorito(slug: string): string[] {
  const favoritos = obtenerFavoritos();

  const nuevosFavoritos = favoritos.includes(slug)
    ? favoritos.filter((item) => item !== slug)
    : [...favoritos, slug];

  localStorage.setItem(
    CLAVE,
    JSON.stringify(nuevosFavoritos)
  );

  window.dispatchEvent(new Event(EVENTO));

  return nuevosFavoritos;
}