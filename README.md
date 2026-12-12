# 🍿 CineVerse

### Tu próxima película empieza aquí.

## 🌐 Demo en producción

Puedes acceder a la aplicación publicada en Vercel:

[CineVerse - Ver aplicación](https://cineverse-liard-delta.vercel.app/)

CineVerse es una aplicación web dedicada al mundo del cine, desarrollada como proyecto final de la asignatura Web I.

Mi objetivo ha sido crear una plataforma visual, intuitiva y responsive donde los usuarios puedan descubrir películas, consultar información sobre ellas y guardar sus favoritas.

## ✨ Funcionalidades

- Página principal con películas destacadas.
- Catálogo de ocho películas.
- Buscador por título.
- Filtros por género.
- Ordenación por puntuación, fecha y título.
- Fichas individuales de películas mediante rutas dinámicas.
- Colección personal de favoritos mediante localStorage.
- Programación de televisión mediante la API externa de TVmaze.
- API propia para consultar las películas.
- Pantallas de carga y error personalizadas.
- Diseño responsive con una estética cinematográfica.

Las puntuaciones del catálogo son datos de demostración y no proceden de IMDb.

## 🛠️ Tecnologías utilizadas

- Next.js 16 y App Router.
- React.
- TypeScript.
- Tailwind CSS.
- Lucide React.
- Vitest.
- ESLint.
- Git y GitHub.
- API de TVmaze.

## 📂 Estructura del proyecto

```text
src/
├── app/
│   ├── api/
│   │   └── peliculas/
│   │       ├── route.ts
│   │       └── [slug]/
│   │           └── route.ts
│   ├── cartelera/
│   │   ├── page.tsx
│   │   ├── loading.tsx
│   │   └── error.tsx
│   ├── favoritos/
│   │   └── page.tsx
│   ├── peliculas/
│   │   ├── page.tsx
│   │   ├── layout.tsx
│   │   ├── error.tsx
│   │   └── [slug]/
│   │       ├── page.tsx
│   │       └── not-found.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
├── lib/
└── tests/
    └── peliculas.test.ts
```

## 🚀 Instalación y ejecución

Clonar el repositorio:

```bash
git clone https://github.com/pilar0000/mision6.git
```

Acceder al proyecto:

```bash
cd mision6
```

Instalar las dependencias:

```bash
npm install
```

Iniciar el servidor de desarrollo:

```bash
npm run dev
```

Abrir http://localhost:3000 en el navegador.

## 🌐 API propia

La aplicación dispone de dos endpoints creados mediante Route Handlers de Next.js.

| Método | Endpoint | Funcionalidad |
|---|---|---|
| GET | /api/peliculas | Obtener todas las películas |
| GET | /api/peliculas/[slug] | Obtener una película concreta |

La API devuelve los datos en formato JSON. Si se solicita una película inexistente, devuelve un código de estado 404.

El catálogo consume esta API mediante fetch desde un Client Component.

## ⚙️ Arquitectura de Next.js

He utilizado Server Components para las páginas que no necesitan gestionar directamente la interacción del usuario y Client Components para funcionalidades como el buscador, los filtros y los favoritos.

También he implementado rutas dinámicas mediante el parámetro slug, layouts anidados y metadatos personalizados para cada película.

La página de cartelera obtiene información de TVmaze mediante fetch desde el servidor. Además, cuenta con pantallas personalizadas de carga y error.

## 🧪 Testing

He incorporado Vitest para comprobar la lógica del catálogo.

Las pruebas verifican:

1. La búsqueda de una película existente.
2. La búsqueda de una película inexistente.
3. El comportamiento ante un slug vacío.
4. El filtrado de películas destacadas.
5. La ausencia de slugs duplicados.

Resultado obtenido: **5 de 5 tests superados**.

Para ejecutar las pruebas:

```bash
npm run test
```

Para comprobar la calidad del código:

```bash
npm run lint
```

Para generar la compilación de producción:

```bash
npm run build
```

## 🤖 Uso de IA

Durante el desarrollo de CineVerse he utilizado ChatGPT como herramienta de apoyo para organizar el proyecto, generar propuestas de código, diseñar la interfaz, comprender los conceptos de Next.js y resolver errores.

El desarrollo se ha realizado por etapas, incorporando las funcionalidades de forma progresiva.

Un ejemplo de mensaje real enviado a ChatGPT durante el desarrollo fue:

> que resultado debería salir?

Esta consulta surgió durante la configuración de Vitest, cuando necesitaba saber qué resultado debía obtener al ejecutar las pruebas.

También he utilizado capturas reales de los errores de la terminal para solicitar ayuda en la resolución de conflictos de dependencias y problemas detectados por ESLint.

He integrado el código en los archivos del proyecto, ejecutado los comandos desde mi ordenador y realizado los commits de Git. La generación de código ha contado ampliamente con la asistencia de IA.

Para verificar el código generado he ejecutado las pruebas de Vitest, la compilación de producción y ESLint. Durante estas comprobaciones detecté dos errores relacionados con la actualización del estado dentro de useEffect, que posteriormente corregí.

## 🔍 Autopsia

### Decisión 1: almacenar los favoritos en localStorage

Decidí guardar los favoritos en el navegador para permitir que el usuario mantenga su colección sin necesidad de registrarse.

Inicialmente utilicé useState y useEffect, pero durante las comprobaciones ESLint detectó problemas relacionados con la actualización directa del estado dentro del efecto.

Finalmente, utilicé useSyncExternalStore para sincronizar los componentes con localStorage y evitar esos errores.

La alternativa habría sido mantener la implementación inicial o desactivar la regla de ESLint. Descarté esta opción porque prefería resolver el problema en lugar de ocultarlo.

La principal limitación es que los favoritos no se comparten entre dispositivos ni están asociados a una cuenta.

### Decisión 2: utilizar un catálogo local y una API externa

Decidí utilizar un catálogo local de películas y crear una API propia para consultar sus datos. Además, incorporé TVmaze para trabajar con información externa obtenida desde el servidor.

La alternativa habría sido utilizar una API externa para gestionar todo el catálogo de películas.

Descarté esa opción para mantener un mayor control sobre el contenido, el diseño y los datos de las películas, evitando depender completamente de un servicio externo.

Como limitación, el catálogo local no se actualiza automáticamente y necesita mantenimiento manual.

## 📚 Fuentes y créditos

- Next.js: https://nextjs.org/
- React: https://react.dev/
- Tailwind CSS: https://tailwindcss.com/
- Vitest: https://vitest.dev/
- Lucide: https://lucide.dev/
- Datos de programación televisiva: https://www.tvmaze.com/