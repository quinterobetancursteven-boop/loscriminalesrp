# Dashboard Roleplay - Supabase (EN ESPAÑOL)

Proyecto mínimo funcional: paneles para Policía, Bandas, Mecánicos, Médicos, Ejército, Bomberos y un Panel de Administradores.
Incluye integración con Supabase y **auditoría / logs avanzados**.

## Contenido del paquete
- `src/` - Código React (Vite)
- `sql/setup.sql` - SQL para crear tablas, función `registrar_log` y triggers automáticos
- `.env.example` - variables de entorno para Supabase
- `README.md` - este archivo (en español)

## Requisitos
- Node 18+ y npm o pnpm
- Cuenta en Supabase

## Pasos para usar (local)
1. Clona o descomprime el proyecto.
2. Instala dependencias:
   ```bash
   npm install
   ```
3. Crea un proyecto en Supabase y copia la `URL` y `ANON KEY` (o service role key si es necesario para pruebas).
4. Crea las tablas y funciones en Supabase usando `sql/setup.sql` (pegándolo en SQL Editor de Supabase).
5. Copia `.env.example` a `.env` y rellena:
   ```
   VITE_SUPABASE_URL=https://tu-supabase-url.supabase.co
   VITE_SUPABASE_KEY=tu-anon-or-service-role-key
   ```
6. Ejecuta en local:
   ```bash
   npm run dev
   ```
7. Abre `http://localhost:5173`

## Despliegue a Netlify
1. Crea un nuevo sitio en Netlify (conectar repo github o subir).
2. En `Site settings` > `Build & deploy` > `Environment` añade las mismas variables:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_KEY`
3. Build command: `npm run build`
   Publish directory: `dist`
4. Deploy

## Notas sobre seguridad y auditoría
- El proyecto incluye una función SQL `registrar_log` y triggers que auditan `INSERT`.
- Las llamadas desde el frontend usan la función RPC `registrar_log` y además las inserciones activan triggers (doble registro: útil en pruebas).
- Para producción activa RLS y crea políticas por roles. Se recomienda usar Supabase Auth y service roles o funciones server-side para acciones sensibles.

## Qué puedo hacer por ti (siguiente paso)
- Añadir autenticación con Supabase Auth (email / magic link / OAuth).
- Añadir RLS y políticas SQL predefinidas.
- Mejorar interfaz (Tailwind/shadcn/ui) y agregar filtros en panel admin.
- Exportar logs a CSV y agregar paginación.

¡Dime qué quieres que haga ahora!