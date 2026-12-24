# HQ en Vercel

- Sitio: https://work-hq-delta.vercel.app (proyecto Vercel `work-hq`).
- Datos: Supabase, tabla `public.docs` (col, id, data). `schema.sql` la crea; además: `grant select, insert, update, delete on public.docs to anon, authenticated;`
- Publicar: copiar `index.html` a una carpeta vinculada con `vercel link --project work-hq` y correr `vercel deploy --prod`.
