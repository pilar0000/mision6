const CLAVE = "cineverse-favoritos";

// Obtener las películas guardadas
export function obtenerFavoritos(): string[] {
  try {
    const datos = localStorage.getItem(CLAVE);
    return datos ? JSON.parse(datos) : [];
  } catch {
    return [];
  }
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

  return nuevosFavoritos;
}