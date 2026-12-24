# Browstar

Juego de acción y disparos con vista cenital para el navegador. Está escrito en TypeScript, se dibuja con Canvas 2D y se compila con Bun.

**Jugar:** https://cirocapristo.github.io/browstar/

## Ejecutar

Necesitas [Bun](https://bun.sh).

```bash
bun install
bun run dev        # servidor de desarrollo en http://127.0.0.1:4173
```

- `bun run build`: crea la versión estática en `dist/`.
- `bun run typecheck`: comprueba los tipos con TypeScript.

## Modos de juego

- **Solo:** supervivencia todos contra todos.
- **Dúo:** supervivencia por parejas, con 5 equipos.
- **Atraco (3 contra 3):** rompe la caja del equipo rival antes de que destruyan la tuya.
- **Noqueo (3 contra 3):** elimina a todo el equipo rival. Gana el mejor de 3 rondas.
- **Browball (3 contra 3):** gana el primer equipo que marca 2 goles.

Cada hora hay un modo destacado distinto. Hay cuatro dificultades para los bots: Fácil, Medio, Difícil e Infierno.

## Personajes y progreso

Hay 40 personajes. Cada uno tiene su vida, velocidad, tipo de disparo y ulti. En la tienda se compran aspectos (oscuro, dorado y neón) y mascotas. Antes de cada partida, la ruleta de buffies te da una mejora al azar.

## Controles

| Acción | Tecla |
| --- | --- |
| Moverse | WASD o flechas |
| Apuntar | Ratón (mantén el clic para ver la línea de tiro) |
| Disparar | Espacio |
| Preparar la ulti | Q, y después Espacio para lanzarla |
| Chutar en Browball | Espacio (con el balón) |
| Reiniciar | R |

En el menú:

| Acción | Tecla |
| --- | --- |
| Empezar | Intro |
| Elegir dificultad | 1 a 4 |
| Elegir modo | 5 (Atraco), 6 (Noqueo) o 7 (Browball) |
| Volver | Escape |

## Archivos

- `index.html`: página de entrada.
- `src/main.ts`: todo el juego (lógica, bots, dibujo e interfaz).
- `src/styles.css`: estilos de la página.
- `src/dev-server.ts`: servidor de desarrollo con Bun.
- `.github/workflows/pages.yml`: publica el juego en GitHub Pages con cada push a `main`.
