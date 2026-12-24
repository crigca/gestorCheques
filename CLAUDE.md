# Gestor de Cheques — Contexto para Claude

## Qué es este proyecto

App web para gestionar cheques recibidos y emitidos. Límite de 30 cheques totales (restricción de negocio
deliberada, no técnica). Permite registrar, editar y eliminar cheques en dos bandejas: entrada y salida.

MVP funcional con deploy en Vercel + Aurora MySQL (producción) y SQLite (desarrollo local).

## Stack

- **Framework:** Next.js 15 (App Router)
- **UI:** React 19 + TypeScript + Tailwind CSS 3
- **ORM:** Prisma 6
- **DB producción:** MySQL (Aurora Serverless en AWS, conectada desde Vercel)
- **DB local:** SQLite (`prisma/prisma/dev.db`)
- **Deploy:** Vercel
- **Iconos:** lucide-react

## Estructura de rutas

```
/           → Home (presentación)
/inbox      → Bandeja de entrada (registrar cheques recibidos)
/outbox     → Bandeja de salida (registrar cheques emitidos)
/general    → Panel general con ambas tablas + edición/eliminación
/about      → Info del proyecto
/api/cheques         → GET (listar), POST (crear)
/api/cheques/[id]    → GET, PUT, DELETE por ID
```

## Componentes clave

| Archivo | Qué hace |
|---|---|
| `src/app/components/boxes/Inbox.tsx` | Formulario para cargar cheques de entrada |
| `src/app/components/boxes/Outbox.tsx` | Ídem salida — casi idéntico a Inbox, solo cambia `bandeja` |
| `src/app/components/GeneralPanel.tsx` | Vista general con ambas tablas, maneja estado y llama API |
| `src/app/components/ChequeTable.tsx` | Tabla reutilizable, recibe cheques filtrados por bandeja |
| `src/app/components/EditChequeModal.tsx` | Modal de edición |
| `src/app/components/DeleteChequeModal.tsx` | Modal de confirmación de borrado |
| `src/app/components/MaxChequesModal.tsx` | Modal cuando se alcanzan los 30 cheques |
| `src/libs/prisma.ts` | Singleton de PrismaClient con guard para hot-reload en dev |

## Base de datos — dual schema

El proyecto tiene dos esquemas Prisma:

- `prisma/schema.prisma` → MySQL (producción, Aurora). Es el que usa `npx prisma generate` en postinstall.
- `prisma/schema.local.prisma` → SQLite (desarrollo local).

**Para trabajar en local usar siempre los scripts con sufijo `:local`:**
```bash
npm run migrate:local    # corre migraciones en SQLite local
npm run studio:local     # abre Prisma Studio con la DB local
npm run generate:local   # genera cliente Prisma para SQLite
```

**Variables de entorno:**
- `.env` → producción (Aurora, no commitear)
- `.env.local` → desarrollo local (SQLite path)

## Cosas importantes a tener en cuenta

### API routes están en `.js`, no `.ts`
`src/app/api/cheques/route.js` y `[id]/route.js` son JavaScript plano. Inconsistente con el resto
del proyecto. Si se modifican o agregan rutas, idealmente migrarlas a `.ts`.

### PUT duplicado
Existe un handler `PUT` en `src/app/api/cheques/route.js` (toma el `id` del body) que parece
código muerto. El cliente siempre usa `PUT /api/cheques/:id`. El handler correcto está en
`src/app/api/cheques/[id]/route.js`.

### Inbox y Outbox son casi idénticos
`Inbox.tsx` y `Outbox.tsx` duplican la misma lógica de formulario, solo difieren en `bandeja`
("entrada" vs "salida") y en el orden de algunos campos. Si se modifica uno hay que modificar el
otro. Es candidato a refactor en un componente único `ChequeForm`.

### Límite de 30 cheques
Está hardcodeado en tres lugares:
- `src/app/api/cheques/route.js` (server-side, el real)
- `src/app/components/boxes/Inbox.tsx` (client-side, defensivo)
- `src/app/components/boxes/Outbox.tsx` (ídem)

### Fechas y timezone
El proyecto tiene lógica explícita para evitar desfasajes de zona horaria. Las fechas se guardan y
se devuelven siempre en formato `YYYY-MM-DD`. Cuando se construyen `Date` para Prisma se usa
`T00:00:00` sin `Z` para fechas locales, y `T00:00:00Z` en el modal de edición. Tener cuidado si
se toca cualquier lógica de fechas.

## Cómo correr localmente

```bash
npm install
npm run migrate:local   # solo la primera vez o tras cambios de schema
npm run dev
```
