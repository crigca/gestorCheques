# Estado actual — Gestor de Cheques

Última actualización: 2026-12-24

## Dónde quedamos

MVP completo y funcional. El proyecto tiene CRUD de cheques funcionando, diseño responsive,
menú mobile, validaciones en formularios y límite de 30 cheques. Está deployado en Vercel
conectado a Aurora MySQL.

Esta sesión fue la primera con Claude: se exploró el código completo y se armó el CLAUDE.md
y esta estructura de progreso.

## Próximos pasos posibles

No hay tareas definidas aún. Algunas cosas que se detectaron como candidatas (sin prioridad):

1. **Migrar API routes de `.js` a `.ts`** — `src/app/api/cheques/route.js` y `[id]/route.js`
   son JavaScript plano, inconsistente con el resto TypeScript del proyecto.

2. **Eliminar el PUT duplicado** — el handler `PUT` en `/api/cheques/route.js` parece código
   muerto (el cliente siempre usa `/api/cheques/:id`). Revisar y borrar si se confirma.

3. **Refactorizar Inbox/Outbox** — `Inbox.tsx` y `Outbox.tsx` son casi idénticos. Se podrían
   unificar en un componente `ChequeForm` que reciba `bandeja` como prop.

4. **Definir roadmap** — no existe `features.json`. Si hay features planeadas, armarlo.

## Decisiones tomadas

- Dos esquemas Prisma (SQLite local / MySQL producción) es intencional, no un error.
- El límite de 30 cheques es una restricción de negocio deliberada.
- No hay auth — es una app de uso personal/interno, sin multi-tenancy.
