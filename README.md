# Zara Web Challenge

## Introducción

El objetivo del reto es crear una aplicación web para visualizar, buscar y gestionar un catálogo de teléfonos móviles, con un flujo de detalle del producto y carrito de compras.

## Stack tecnológico

- Framework: Next.js (App Router)
- Librería UI: React 19
- Lenguaje: TypeScript
- Estilos: CSS Modules + Tailwind CSS v4
- Gestión de estado: React Context API
- Persistencia: LocalStorage
- Testing: Jest + React Testing Library
- Linting: ESLint (eslint-config-next)

## Arquitectura y decisiones técnicas

- Uso de App Router de Next.js para SSR/SSG
- Separación por capas: components, lib, context, types
- Estado global del carrito desacoplado mediante CartContext
- Persistencia en localStorage para simplificar el alcance del reto
- Fetch de datos centralizado en lib/ para reutilización
- Componentes reutilizables en Common/

## Estructura de carpetas

- `app/`
  - `page.tsx`: lista de teléfonos
  - `Phone/[id]/page.tsx`: detalle del teléfono
  - `Cart/page.tsx`: carrito
  - `globals.css`: estilos globales
- `components/`
  - `Phone/PhoneList`, `PhoneListItem`
  - `Phone/PhoneDetailView/*` (color, almacenamiento, especificaciones, similares)
  - `Cart/CartList`, `CartListItem`, botones de control
  - `Common/NavBar`, `Price`, `SearchInput`, etc.
- `context/CartContext.tsx`: estado de carrito + acciones (add, remove, update)
- `lib/api.ts`: cliente `fetch` con `x-api-key`
- `lib/products.ts`: consultas a la API de productos
- `types/product.ts`: definiciones de tipos de producto
- `tests/`: pruebas unitarias/integración
- `tests/`: pruebas unitarias/integración

## Funcionalidades implementadas

1. Vista Listado de Teléfonos (`/`)
   - Grid responsive (hasta Móvil/Tableta/Escritorio)
   - Tarjetas con imagen, nombre, marca y precio
   - Búsqueda en tiempo real (filtro local/llamada API según fallback)
   - Contador de resultados
   - `NavBar` con enlace al home y contador de ítems del carrito
   - Click en tarjeta lleva a la vista detalle

2. Vista Detalle de Teléfono (`/Phone/[id]`)
   - Nombre, marca, descripción y especificaciones
   - Imagen principal actualizable según color seleccionado
   - Selectores de color y almacenamiento
   - Precio base + ajuste por opción de almacenamiento
   - Botón `Añadir al carrito` habilitado solo con color+capacidad
   - Sección `Productos similares` (fetch según categoría/marca)

3. Vista Carrito (`/Cart`)
   - Lista de productos con imagen, nombre, color y almacenamiento
   - Precio unitario y subtotal
   - Botón para eliminar producto individual
   - Control de cantidad y total de la compra
   - Botón `Continuar comprando` a `/`

4. Persistencia de carrito
   - `localStorage` guarda y restaura el carrito entre recargas

5. Calidad y accesibilidad
   - Console limpio de errores y warnings en modo dev
   - 1 prueba implementada para `CartContext`
   - Aspecto responsive y controles semánticos (botones, labels)

## Guía de uso

1. Instalar dependencias

```bash
npm install
```

2. Modo desarrollo

```bash
npm run dev
```

Ir a `http://localhost:3000`

3. Build en producción

```bash
npm run build
npm run start
```

4. Linter

```bash
npm run lint
```

5. Tests

```bash
npm run test
npm run test:coverage
```

## Modo desarrollo / producción

- Next.js provee de fábrica:
  - `npm run dev`: modo desarrollo con HMR, sin minificación.
  - `npm run build`: optimiza y minifica assets en producción.
  - `npm run start`: servidor Next optimizado.