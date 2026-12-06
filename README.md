# Mencha's Craving · Sitio web

Sitio web de la **Heladería Mencha's Craving** (El Doncello, Caquetá), hecho con [Astro](https://astro.build).

## Cómo verlo en tu computador

Necesitas tener instalado **Node.js** (versión LTS) y **VS Code**.

1. Abre esta carpeta en VS Code (**Archivo → Abrir carpeta**).
2. Abre una terminal (**Terminal → Nueva terminal**).
3. Solo la primera vez, instala lo que necesita el proyecto:
   ```
   npm install
   ```
4. Arranca el sitio:
   ```
   npm run dev
   ```
5. Abre en el navegador la dirección que aparece (normalmente **http://localhost:4321**).
   Cada vez que guardes un cambio, la página se actualiza sola.
6. Para detenerlo, en la terminal presiona **Ctrl + C**.

## Dónde está cada cosa

```
menchas-craving/
├── public/                  ← Archivos que se usan tal cual
│   ├── favicon.png          ← Ícono de la pestaña del navegador
│   └── img/
│       ├── logo.png
│       ├── compartir.jpg    ← Imagen que sale al compartir el enlace
│       └── productos/       ← Aquí van las fotos de los productos
│
├── src/
│   ├── data/                ← ✏️ LOS DATOS (lo que más vas a editar)
│   │   ├── negocio.js       ← WhatsApp, dirección, horario, redes, mapas
│   │   ├── productos.js     ← Fotos de portada, productos destacados, temporada
│   │   └── menu.js          ← Menú completo, sabores y precios
│   │
│   ├── components/          ← Piezas que se repiten en varias páginas
│   │   ├── Header.astro     ← Banner con logo, menú y botones
│   │   ├── Footer.astro     ← Pie de página
│   │   └── ProductoTarjeta.astro
│   │
│   ├── layouts/
│   │   └── BaseLayout.astro ← Estructura común de todas las páginas
│   │
│   ├── pages/               ← Cada archivo es una página del sitio
│   │   ├── index.astro          → /
│   │   ├── menu.astro           → /menu
│   │   └── quienes-somos.astro  → /quienes-somos
│   │
│   └── styles/
│       └── global.css       ← Colores de la marca y estilos generales
│
├── astro.config.mjs         ← Configuración (aquí va el dominio)
└── package.json             ← Lista de lo que necesita el proyecto
```

## Tareas comunes

**Cambiar un precio del menú** → `src/data/menu.js`, busca el producto y cambia el valor.

**Poner la foto de un producto**
1. Guarda la foto en `public/img/productos/` con un nombre sin espacios ni tildes, por ejemplo `banana-split.jpg`.
2. En `src/data/productos.js`, en ese producto, escribe: `imagen: '/img/productos/banana-split.jpg'`.

**Anunciar un producto de temporada** → en `src/data/productos.js`, llena `nombre`, `descripcion` y `precio` de `temporada`. Para quitarlo, déjalos vacíos.

**Cambiar el horario o el WhatsApp** → `src/data/negocio.js`.

**Cambiar un color de la marca** → al inicio de `src/styles/global.css`.

## Comandos

| Comando           | Qué hace                                               |
| ----------------- | ------------------------------------------------------ |
| `npm install`     | Instala lo necesario (solo la primera vez)             |
| `npm run dev`     | Abre el sitio en tu computador para trabajar en él     |
| `npm run build`   | Genera la versión final en la carpeta `dist/`          |
| `npm run preview` | Muestra la versión final antes de publicarla           |

## Pendientes

- [ ] Fotos reales de los productos (portada, destacados y "Quiénes somos")
- [ ] Precio de la Paletería Crem Helado (`src/data/productos.js`)
- [ ] Subir a GitHub y conectar con Netlify
- [ ] Comprar el dominio y ponerlo en `astro.config.mjs`
