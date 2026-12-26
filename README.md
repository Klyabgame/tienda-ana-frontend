# Tienda Ana — Frontend

Catálogo web para un negocio de **colonias, cremas y ropa**. Los clientes exploran los productos, los filtran y escriben por WhatsApp para comprar. No hay login, carrito ni pagos.

## Funcionalidades

- **Catálogo:** buscador, filtro por categoría, orden por precio o nombre, paginación y etiqueta "Agotado".
- **Detalle de producto** (`/producto/:slug`): fotos, descripción, precio en soles, stock, tallas, colores o tamaño en ml, y productos relacionados.
- **WhatsApp:** el botón "Contáctanos por WhatsApp" abre un chat con el producto, la variante elegida y el enlace ya escritos.
- **Estados:** carga, error, "sin resultados" y página 404.

## Tecnologías

Angular 22 (standalone, signals, SSR) · Angular Material · Tailwind CSS 4 · ESLint · Prettier · Vitest

## Requisitos

- **Node.js 22.22.3 o superior** (Angular 22 no funciona con Node 20). Con nvm: `nvm install 22 && nvm use 22`.
- npm 10 o superior.

## Cómo levantarlo

```bash
npm install
npm start
```

Abre <http://localhost:4200>. La página se recarga sola al guardar cambios.

## Comandos útiles

| Comando                | Qué hace                                  |
| ---------------------- | ----------------------------------------- |
| `npm start`            | Servidor de desarrollo                    |
| `npm run build`        | Build de producción (con SSR)             |
| `npm test`             | Pruebas unitarias                         |
| `npm run lint`         | Revisa el código con ESLint               |
| `npm run format`       | Formatea el código con Prettier           |
| `npm run format:check` | Verifica el formato sin modificar nada    |

### Probar el build de producción

```bash
npm run build
NG_ALLOWED_HOSTS=localhost PORT=4001 npm run serve:ssr:tienda-ana-frontend
```

El servidor rechaza hosts no autorizados. En producción, añade tu dominio en `security.allowedHosts` de `angular.json` o en la variable `NG_ALLOWED_HOSTS`.

## Configuración

Todo está en `src/app/core/config/site.config.ts`:

- `whatsappNumber`: número de WhatsApp en formato internacional, sin `+` (hoy es `51XXXXXXXXX`, **reemplázalo por el real**).
- `name`, `tagline`, `currency`, `locale` y `pageSize` (productos por página).

Los colores se cambian en un solo lugar: la paleta de `src/material-theme.scss`. Tailwind los toma de ahí automáticamente.

## Estructura

```text
src/app/
├── core/       Modelos, repositorio de datos, datos de ejemplo, servicio de WhatsApp y configuración
├── shared/     Componentes reutilizables (tarjeta, header, footer, estados) y utilidades
└── features/   Páginas: catalog, product-detail, not-found
```

## Datos de ejemplo y base de datos

Por ahora los productos salen de `MockProductRepository` (12 productos en `core/data/mock-products.ts`). Los componentes solo usan la clase abstracta `ProductRepository`, así que conectar una base de datos real no requiere cambiar la interfaz:

1. Crea `ApiProductRepository`, que extienda `ProductRepository` e implemente sus cuatro métodos.
2. En `src/app/app.config.ts`, cambia `useClass: MockProductRepository` por `useClass: ApiProductRepository`.

Las fotos de ejemplo están en `public/images/products/`. Cuando tengas las reales, cambia las URLs de `images` en tus datos.
