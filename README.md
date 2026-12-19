# RAYNET REAL ESTATE (demo)
Sitio inmobiliario de lujo ficticio. Todos los datos, agentes y testimonios son de demostración.

## Instalación
    npm install
    cp .env.example .env.local
    npm run dev   # http://localhost:3000
Sin credenciales de Supabase funciona en **modo demostración local**: formularios y favoritos usan localStorage y `/admin` entra sin login.

## Supabase
1. Crea un proyecto en supabase.com.
2. Ejecuta `supabase/schema.sql` en el SQL Editor (tablas, RLS y bucket de fotos).
3. Crea un usuario en Authentication y márcalo admin: `insert into profiles (id, role) values ('<UUID>', 'admin');`
4. Copia URL y anon key a `.env.local`. La anon key es pública: la seguridad la aplican las políticas RLS.

## Vercel
Sube el repositorio, importa en vercel.com, agrega las variables de `.env.example` y despliega.

## Recursos opcionales
- `public/hero.mp4`: video del hero (si falta se muestra la foto).
- `public/tour/frame-001.jpg … frame-120.jpg`: secuencia del recorrido (si falta se usan fotos).

## Pendiente de ampliar
Recorrido 360° y plano, formulario de visita ligado a cada propiedad, que la web pública lea las propiedades desde Supabase (hoy usa datos demo), sitemap y transiciones entre páginas.
