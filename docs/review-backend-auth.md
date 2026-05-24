# Revisión del proyecto, mejoras y conexión con backend

## Revisión actual

### Puntos fuertes
- App modular con componentes bien separados (editor, preview, export)
- Persistencia offline vía localStorage (hook `useLocalStorage`)
- Excelente UX con drag-and-drop (dnd-kit), 3 layouts (editor/split/preview)
- UI pulida con shadcn/ui, Tailwind CSS 4, modo oscuro
- Formularios con React Hook Form + Zod (validación tipada)
- Exportación a PDF y JSON

### Puntos a mejorar
| Aspecto | Problema | Propuesta |
|---|---|---|
| Estado global | El estado vive solo en `page.tsx`, se pasa por props. Al crecer, se vuelve difícil de mantener. | Migrar a un store con Zustand o Context + useReducer |
| Persistencia | localStorage no escala, no hay sync entre dispositivos, riesgo de pérdida de datos | Migrar a backend con base de datos |
| Sin backend | No hay API, no hay autenticación, no hay multi-usuario | Implementar API REST con Next.js API Routes o un backend separado |
| Sin testing | No hay tests unitarios ni de integración | Agregar Vitest + Testing Library |
| SEO | Sin metadatos dinámicos, sin sitemap | Agregar generateMetadata y sitemap.xml |
| Error boundaries | No hay manejo de errores granular | Agregar ErrorBoundary por sección |
| Accesibilidad | Faltan roles ARIA y labels en algunos controles | Auditoría con axe-core |

---

## Implementación de conexión con backend

### Arquitectura propuesta

```
┌─────────────────────────────────────────────────────┐
│                   Frontend (Next.js)                 │
│  ┌─────────┐  ┌──────────┐  ┌───────────────────┐   │
│  │  Pages   │  │  API      │  │  Auth (Clerk)     │   │
│  │  (App    │  │  Routes   │  │  - Sign in/up     │   │
│  │  Router) │  │  /api/*   │  │  - Middleware      │   │
│  └─────────┘  └──────────┘  └───────────────────┘   │
└──────────────────────┬──────────────────────────────┘
                       │ HTTPS
┌──────────────────────▼──────────────────────────────┐
│               Backend (API)                          │
│  ┌─────────────┐  ┌──────────────┐                   │
│  │  REST/GraphQL│  │  Auth        │                   │
│  │  Handlers    │  │  Validation  │                   │
│  └──────┬──────┘  └──────────────┘                   │
└─────────┼───────────────────────────────────────────┘
          │
┌─────────▼───────────────────────────────────────────┐
│               Base de datos                          │
│  PostgreSQL (Neon / Supabase)                        │
└─────────────────────────────────────────────────────┘
```

### Opción A: API Routes en Next.js (más simple)

Usar las API Routes de Next.js dentro del mismo proyecto. Ideal para empezar.

```
app/
├── api/
│   ├── auth/
│   │   └── [[...rest]]/route.ts   # Clerk webhooks y callback
│   ├── cv/
│   │   ├── route.ts               # GET /api/cv (listar), POST (crear)
│   │   ├── [id]/
│   │   │   └── route.ts           # GET, PUT, DELETE /api/cv/:id
│   └── user/
│       └── route.ts               # GET /api/user (perfil)
```

**ORM recomendado**: Prisma + PostgreSQL (Neon serverless)

### Opción B: Backend separado (más escalable)

Backend independiente con Node.js + Express/Fastify o Python + FastAPI.

| Backend | Pros |
|---|---|
| Node.js + Express/Fastify + Prisma | Mismo lenguaje que frontend, facilidad |
| Python + FastAPI + SQLAlchemy | Tipado fuerte, rendimiento, documentación automática |

### Modelo de datos para base de datos

```prisma
model User {
  id        String   @id @default(cuid())
  email     String   @unique
  name      String?
  image     String?
  cvs       CV[]
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

model CV {
  id          String       @id @default(cuid())
  userId      String
  user        User         @relation(fields: [userId], references: [id])
  title       String       @default("Mi CV")
  personalInfo Json         // PersonalInfo como JSON
  sections    Json         // CVSection[] como JSON
  createdAt   DateTime     @default(now())
  updatedAt   DateTime     @updatedAt
}
```

> **Nota**: Se usa `Json` para `personalInfo` y `sections` porque la estructura es dinámica, pero se valida con Zod en la capa de API.

### Flujo de datos con backend

1. El usuario inicia sesión (Clerk)
2. Al cargar la página, se llama a `GET /api/cv` trayendo los CVs del usuario
3. Cada modificación llama a `PUT /api/cv/:id` y actualiza la BD
4. Se puede mantener un cache local con SWR / TanStack Query para evitar llamadas innecesarias
5. localStorage queda como backup offline (opcional)

### Librerías recomendadas

| Propósito | Librería |
|---|---|
| Data fetching | TanStack Query (React Query) |
| API client | ky o fetch nativo con wrappers |
| ORM | Prisma |
| Base de datos | PostgreSQL (Neon serverless) |
| Auth | Clerk (ver sección abajo) |

---

## Autenticación: recomendación Clerk

**Clerk** es la mejor opción para este proyecto por estas razones:

### Por qué Clerk

| Característica | Clerk | NextAuth.js | Auth0 | Supabase Auth |
|---|---|---|---|---|
| Setup inicial | Minutos | Horas | Horas | Minutos |
| UI prebuilt | `<SignIn />`, `<UserButton />` | Requiere custom | Hosteada | Custom |
| Middleware Next.js | Nativo | Nativo | Custom | Custom |
| Multi-factor auth | ✅ | ❌ nativo | ✅ | ❌ nativo |
| Webhooks | ✅ Nativo | ✅ Nativo | ✅ | ✅ |
| Precio (startup) | Gratis (10k MAU) | Gratis | Gratis (7k) | Gratis |
| Organizations | ✅ | ❌ | ✅ | ❌ |

### Integración básica con Clerk

```bash
pnpm add @clerk/nextjs
```

```typescript
// app/layout.tsx
import { ClerkProvider } from "@clerk/nextjs"

export default function RootLayout({ children }) {
  return (
    <ClerkProvider>
      <html>{children}</html>
    </ClerkProvider>
  )
}
```

```typescript
// middleware.ts
import { clerkMiddleware } from "@clerk/nextjs/server"
export default clerkMiddleware()
export const config = {
  matcher: ["/((?!_next|.*\\..*).*)"],
}
```

```typescript
// app/page.tsx
import { auth } from "@clerk/nextjs/server"

export default async function Page() {
  const { userId } = await auth()
  // userId disponible en Server Components
}
```

### Alternativas viables

1. **NextAuth.js (Auth.js)** — Open source, flexible, buena opción si se prefiere evitar servicios externos
2. **Supabase Auth** — Si ya se planea usar Supabase como BD, su auth viene incluida
3. **Auth0** — Enfoque enterprise, más complejo de configurar pero muy completo

**Recomendación final**: **Clerk** por rapidez de implementación, UI lista para usar, y excelente integración con Next.js 16 App Router.
