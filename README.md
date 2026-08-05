# Gestor de Finanzas — Frontend (React + Supabase)

App de gestión de gastos personales. Supabase actúa como backend (autenticación
+ base de datos Postgres), y este proyecto es el frontend en React + Vite +
Tailwind CSS.

## 1. Crear el proyecto en Supabase

1. Ve a [supabase.com](https://supabase.com) y crea un proyecto nuevo (gratis).
2. Cuando esté listo, entra a **SQL Editor** y ejecuta el contenido del
   archivo `supabase/schema.sql` de este repositorio. Esto crea la tabla
   `expenses` con seguridad a nivel de fila (cada usuario solo ve sus propios
   gastos).
3. Ve a **Settings > API** y copia:
   - `Project URL`
   - `anon public key`
4. Opcional pero recomendado para desarrollo: en **Authentication > Providers
   > Email**, puedes desactivar temporalmente "Confirm email" si no quieres
   confirmar cada cuenta de prueba por correo.

## 2. Configurar el frontend en VS Code

```bash
# 1. Instala las dependencias
npm install

# 2. Copia el archivo de variables de entorno
cp .env.example .env
```

Abre `.env` y pega tus datos de Supabase:

```
VITE_SUPABASE_URL=https://TU-PROYECTO.supabase.co
VITE_SUPABASE_ANON_KEY=tu-clave-publica-anon
```

## 3. Ejecutar en desarrollo

```bash
npm run dev
```

Abre [http://localhost:5173](http://localhost:5173). Serás redirigido a
`/login`. Crea una cuenta desde "Regístrate aquí", confirma el correo (o
desactiva la confirmación como se explicó arriba) e inicia sesión.

## Estructura del proyecto

```
expense-manager/
├── supabase/
│   └── schema.sql          # Backend: tabla + políticas RLS
├── src/
│   ├── supabaseClient.js   # Cliente de Supabase (usa las env vars)
│   ├── context/
│   │   └── AuthContext.jsx # Maneja la sesión del usuario
│   ├── components/
│   │   ├── ProtectedRoute.jsx
│   │   ├── Navbar.jsx
│   │   ├── ExpenseForm.jsx
│   │   └── ExpenseList.jsx
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   └── Dashboard.jsx
│   ├── App.jsx              # Rutas
│   └── main.jsx
├── package.json
└── tailwind.config.js
```

## Cómo funciona la autenticación

- **Registro** (`Register.jsx`): llama a `supabase.auth.signUp()`. Supabase
  envía un correo de confirmación (configurable en el dashboard).
- **Login** (`Login.jsx`): llama a
  `supabase.auth.signInWithPassword()`. Si las credenciales son correctas,
  Supabase guarda la sesión (token JWT) en el navegador automáticamente.
- **Sesión persistente** (`AuthContext.jsx`): al cargar la app, se recupera la
  sesión activa y se escuchan cambios (login/logout) en tiempo real.
- **Rutas protegidas** (`ProtectedRoute.jsx`): si no hay sesión, redirige a
  `/login`.
- **Seguridad de datos**: cada fila de `expenses` tiene un `user_id`. Las
  políticas RLS en Supabase impiden que un usuario lea o modifique los gastos
  de otro, incluso si alguien manipulara las peticiones desde el navegador.

## Próximos pasos sugeridos

- Agregar gráficos de gastos por categoría (por ejemplo, con `recharts`).
- Agregar edición de gastos (actualmente solo se puede crear y eliminar).
- Agregar filtros por rango de fechas o categoría.
- Desplegar el frontend en Vercel o Netlify (variables de entorno igual que
  en `.env`).
