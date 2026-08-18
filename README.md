# EMMER OS — Sistema Operativo de Operación Diaria para Cadenas de Cafeterías y Panaderías

EMMER OS es una plataforma SaaS multi-tenant diseñada para digitalizar, trazar y optimizar la operación diaria en restaurantes, cafeterías y panaderías. El módulo central es el **Motor de Checklists** ultrarrápido y totalmente configurable sin código.

---

## 🚀 Pasos para conectar este proyecto con GitHub

Sigue estos sencillos pasos en tu terminal desde la carpeta descomprimida `emmer-os`:

```bash
# 1. Inicializar el repositorio Git
git init

# 2. Agregar todos los archivos al staging
git add .

# 3. Hacer el primer commit
git commit -m "feat: initial commit - EMMER OS full stack codebase"

# 4. Renombrar la rama principal a main
git branch -M main

# 5. Conectar con tu repositorio en GitHub (reemplaza con tu URL)
git remote add origin https://github.com/TU-USUARIO/emmer-os.git

# 6. Subir el código a GitHub
git push -u origin main
```

---

## 🛠️ Configuración Local e Instalación

1. **Instalar dependencias:**
   ```bash
   npm install
   ```

2. **Configurar variables de entorno:**
   Copia `.env.example` a `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
   Llena las credenciales de Supabase:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://tu-proyecto.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=tu-anon-key
   SUPABASE_SERVICE_ROLE_KEY=tu-service-role-key
   ```

3. **Ejecutar la base de datos en Supabase:**
   Copia el contenido de `supabase/schema.sql` y ejecútalo en el **SQL Editor** de tu panel de Supabase.

4. **Iniciar el servidor de desarrollo:**
   ```bash
   npm run dev
   ```
   Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

---

## 📁 Estructura del Proyecto

```
emmer-os/
├── app/                  # Next.js 15 App Router (Dashboard, Checklists, Handover, Shortages)
├── components/           # Componentes UI (shadcn) y Módulos de la Aplicación
├── lib/                  # Clientes Supabase, Validaciones Zod, Utilidades
├── types/                # Definiciones de tipos TypeScript
├── supabase/             # Esquema SQL completo con RLS y Triggers
├── public/               # Manifest PWA y Service Worker offline
└── package.json          # Dependencias del proyecto
```

---

## ⚡ Licencia & Créditos
Desarrollado para operación comercial de alto rendimiento.
