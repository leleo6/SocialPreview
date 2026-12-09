# SocialPreview

Simulador modular de perfil de Instagram construido con **React**, **Tailwind CSS** y **Vite**, diseñado para previsualizar el feed antes de publicar, gestionar múltiples perfiles en un carrusel circular, enfocar la vista en pantalla completa y exportar perfiles autocontenidos a un único archivo `.html`.

---

## Características Principales

- **Múltiples Perfiles con Carrusel Circular Infinito:**
  - Crea, duplica, selecciona y elimina perfiles independientes (usuario, nombre, categoría, biografía, enlace, nota musical, seguidores, avatar, destacadas y publicaciones).
  - Desplazamiento horizontal continuo en bucle infinito (del último al primero y viceversa) con animación *slide*, botones laterales/superiores, atajos de teclado (`←` / `→`) y gesto *swipe*.
  - Persistencia automática en `IndexedDB` con migración transparente desde versiones anteriores.
- **Edición en Tiempo Real y Vistas Adaptables:**
  - Alterna entre **Modo edición** (campos `contentEditable`, subida de avatar/publicaciones/destacadas y *drag & drop* para reordenar el feed) y **Modo normal** (vista de visitante).
  - Vistas **Móvil** y **PC** (con zoom automático), **Grid 3:4 / 1:1** y **Tema oscuro / claro** (tema oscuro activo por defecto).
- **Modo Pantalla Completa:**
  - Oculta la barra superior de herramientas y márgenes para enfocarse únicamente en el perfil activo.
  - Utiliza la `Fullscreen API` del navegador con respaldo visual (*pseudo-fullscreen*) y salida rápida mediante botón flotante discreto o la tecla `Esc`.
- **Exportar a HTML Autocontenido:**
  - Descarga `perfil-[usuario].html` con todos los estilos, scripts e imágenes embebidas en Base64/Data URL.
  - Archivo listo para compartir o abrir directamente sin servidor: solo lectura interactiva (abrir publicaciones, deslizar carruseles, dar *like*, ver historias destacadas y cambiar de pestaña).

---

## Arquitectura y Principios (DRY & SOLID)

El proyecto sigue una separación clara de responsabilidades:

- **Responsabilidad Única (SRP):**
  - `src/state/` y `src/hooks/useProfileStore.js`: gestión de estado y persistencia en `IndexedDB`.
  - `src/hooks/useFullscreen.js`: ciclo de vida de pantalla completa y respaldo visual.
  - `src/media/canvas.js`: generación de placeholders y recorte/compresión de imágenes en `<canvas>`.
  - `src/export/exportHtml.js`: compilación del documento HTML autocontenido.
  - `src/components/ProfileCarousel.jsx` y `src/components/ProfileFrame.jsx`: separación entre navegación circular entre perfiles y renderizado de un perfil individual.
- **Reutilización (DRY):**
  - `src/components/Modal.jsx`: contenedor y cabecera común para todos los modales.
  - `src/components/ConfirmButton.jsx`: botón reutilizable de confirmación en dos pasos para acciones destructivas (eliminar publicación, destacada, perfil o reiniciar).
  - `src/components/EditableField.jsx`: campo editable reutilizable para texto simple o multilínea.
  - `src/utils/format.js`: funciones puras (`esc`, `plus1`, `uid`, `circularIndex`, `sanitizeFilename`) compartidas entre la app y el exportador HTML.

---

## Estructura del Proyecto

```text
.
├── .github/
│   └── workflows/
│       ├── ci.yml             # Pruebas y build automático en cada push/PR
│       └── release.yml        # Generación de ejecutables (Windows, Linux, macOS)
├── docs/
│   └── InstaPreview.html      # Versión monolítica original conservada como referencia
├── electron/
│   └── main.cjs               # Proceso principal de Electron para empaquetado de escritorio
├── src/
│   ├── components/            # Componentes React de UI y modales
│   ├── export/                # Exportador a HTML autocontenido
│   ├── hooks/                 # Hooks de estado (useProfileStore, useFullscreen)
│   ├── media/                 # Procesamiento de imágenes y canvas
│   ├── state/                 # Persistencia IndexedDB y datos iniciales
│   ├── utils/                 # Utilidades puras y formateo
│   ├── App.jsx                # Composición principal
│   ├── index.css              # Tailwind CSS, variables de tema y animaciones
│   └── main.jsx               # Punto de entrada React
├── tests/                     # Pruebas unitarias con node:test
├── Dockerfile                 # Build multi-etapa (Node 22 + Nginx Alpine)
├── docker-compose.yml         # Orquestación del servicio web
├── nginx.conf                 # Configuración SPA para Nginx
├── package.json
└── vite.config.js
```

---

## Desarrollo Local

Requisitos: **Node.js 22+** y **npm**.

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Ejecutar pruebas unitarias
npm test

# Generar build de producción en dist/
npm run build
```

---

## Despliegue con Docker

Requisitos: **Docker** y **Docker Compose**.

```bash
# Construir imagen y levantar el contenedor (puerto por defecto: 8088)
docker compose up -d --build

# O especificar un puerto personalizado
PORT=3000 docker compose up -d --build

# Ver estado
docker compose ps

# Detener
docker compose down
```

Una vez iniciado, abre `http://localhost:8088` en tu navegador.

---

## Ejecutables de Escritorio (GitHub Actions / Electron)

El repositorio incluye el workflow [.github/workflows/release.yml](.github/workflows/release.yml) para generar automáticamente instaladores y ejecutables con **Electron** y `electron-builder`:

- **Windows:** `.exe` (instalador NSIS y versión portable)
- **Linux:** `.AppImage` y `.deb`
- **macOS:** `.dmg`

### Cómo generar los ejecutables en GitHub
1. Sube el código a GitHub (`git push -u origin main`).
2. Crea y sube un tag de versión (por ejemplo `v2.0.0`):
   ```bash
   git tag v2.0.0
   git push origin v2.0.0
   ```
   También puedes ejecutar el workflow manualmente desde la pestaña **Actions → Build Desktop Executables → Run workflow** en GitHub.

---

## Atajos de Teclado

- `←` / `→`: Cambiar al perfil anterior o siguiente (cuando no hay modales ni campos de texto activos).
- `Esc`: Cerrar modal/historia abierta o salir del modo Pantalla Completa.
- `Enter`: Confirmar edición en campos de texto de una sola línea.
