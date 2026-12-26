# Tienda Ana — Frontend

Catálogo público para un negocio de colonias, cremas y ropa. Sin login, sin carrito y sin pagos: el contacto se hace por WhatsApp (`wa.me`).

## Stack
- Angular 22 (standalone, signals, zoneless-friendly, `OnPush`), SSR con Express (`outputMode: server`).
- Angular Material 22 (tema M3) + Tailwind CSS 4. ESLint (angular-eslint, flat config) + Prettier.
- Tests con Vitest (`ng test`).
- **Node 22.22.3+ obligatorio** (usar `nvm use 22`; Node 20 no funciona con el CLI).

## Comandos
- `npm start` — servidor de desarrollo.
- `npx ng lint` · `npx ng build` · `npx ng test --watch=false` — deben pasar antes de dar algo por terminado.
- `npm run format` / `npm run format:check` — Prettier.
- Probar el SSR local: `NG_ALLOWED_HOSTS=localhost PORT=4003 node dist/tienda-ana-frontend/server/server.mjs` (`allowedHosts` en `angular.json` está vacío; los hosts permitidos se pasan por `NG_ALLOWED_HOSTS`, separados por comas). El puerto por defecto es 4003 (`src/server.ts`).

## Despliegue
- `.github/workflows/deploy.yml`: en cada push a `main` (o manual) corre `npm ci`, `ng lint`, `ng test` y `ng build`; luego sube `dist/` por rsync/SSH al VPS en `$DEPLOY_PATH/releases/<commit>` (por defecto `/var/www/boutiqueana.com.pe`).
- La release activa es el symlink `current`. Se recarga con pm2 (`ecosystem.config.cjs`, modo cluster, 2 instancias, app `tienda-ana`), se verifica con un `curl` al puerto y, si falla, se vuelve a la release anterior. Se conservan las 3 últimas.
- Configurable con variables del repo: `DEPLOY_PATH`, `APP_PORT` (4003), `APP_HOSTS` (`boutiqueana.com.pe,www.boutiqueana.com.pe`). Secrets: `SSH_KEY`, `SSH_USER`, `VPS_HOST`.
- El workflow fija la ruta de Node en el VPS (`~/.nvm/versions/node/v22.24.0`); si se actualiza Node allí, hay que cambiarla.

## Arquitectura (`src/app`)
- `core/` — sin UI: `config/site.config.ts` (nombre, número de WhatsApp `51XXXXXXXXX`, moneda, tamaño de página), `models/` (`Product`, `Category`, `Variant`, `ProductQuery`, `PaginatedResult`), `repositories/`, `data/` (mocks), `services/whatsapp.service.ts`.
- `shared/` — componentes y utilidades reutilizables (card, skeleton, empty/error state, header, footer, `penCurrency`).
- `features/` — páginas lazy (`catalog`, `product-detail`, `not-found`), cada una con sus subcomponentes en `components/`. Las páginas son `export default`.

### Regla clave: acceso a datos
Los componentes **solo** inyectan la clase abstracta `ProductRepository`. La implementación se registra en `app.config.ts` (hoy `MockProductRepository`, ~12 productos con latencia simulada). Para conectar la BD: crear `ApiProductRepository extends ProductRepository` y cambiar el `useClass`. No importar el mock desde componentes.

### Estado y rutas
- El catálogo guarda sus filtros en la URL (`?categoria=&q=&orden=&pagina=`), leídos como inputs con `withComponentInputBinding()`; se cargan con `resource()`.
- Rutas: `''`, `producto/:slug`, `**` (404). Todas en modo `Server` en `app.routes.server.ts`.

## Estilos
- Los colores viven en **un solo lugar**: `src/material-theme.scss` (paleta Material). `src/styles.css` los expone a Tailwind vía `@theme inline` leyendo `--mat-sys-*` (`bg-primary`, `text-on-surface`, `border-outline-variant`, …). No hardcodear colores; la única excepción es el verde de WhatsApp.
- Iconos: `<mat-icon fontIcon="...">` con Material Symbols (la fuente por defecto se fija en `app.config.ts`).
- Diseño pensado primero para escritorio, con clases responsive de Tailwind para adaptar a móvil.

## Convenciones
- Standalone components, `ChangeDetectionStrategy.OnPush`, `input()`/`output()`/signals; control flow `@if/@for`.
- Los outputs no pueden llamarse como eventos nativos del DOM (`select`, `change`, …) — falla `ng lint`.
- Prefijo de selectores `app-`. TypeScript `strict` y `strictTemplates` activos.
- Tests junto al código (`*.spec.ts`); el mock admite `MOCK_LATENCY_MS` para ponerlo en 0 en tests.
- Imágenes de ejemplo: `public/images/products/{slug}-{1,2}.svg`.
