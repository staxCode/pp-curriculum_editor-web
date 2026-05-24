# CV Builder

Aplicación web para crear, editar y exportar currículums vitae (CV) de forma modular con interfaz drag-and-drop.

## Tecnologías

- **Framework:** Next.js 16 (App Router)
- **Lenguaje:** TypeScript
- **UI:** React 19, Tailwind CSS 4, Radix UI
- **Drag & Drop:** dnd-kit
- **Iconos:** Lucide React
- **Formularios:** React Hook Form + Zod
- **Persistencia:** localStorage
- **Despliegue:** Compatible con Vercel

## Características

- Editor de información personal (nombre, email, teléfono, ubicación, web, biografía)
- Secciones modulares: Experiencia, Educación, Habilidades
- Reordenación de secciones mediante drag-and-drop
- Vista previa en vivo con diseño tipo documento
- Exportación a PDF (impresión) y JSON
- Persistencia de datos en localStorage
- Diseño responsive con modo oscuro
- Layouts: Editor, Vista previa o Dividido

## Estructura del proyecto

```
pp-curriculum_editor-web/
├── app/                    # App Router (páginas y layouts)
│   ├── layout.tsx
│   ├── page.tsx            # Página principal
│   └── globals.css
├── components/
│   ├── cv-editor/          # Componentes del editor de CV
│   │   ├── cv-editor.tsx
│   │   ├── cv-preview.tsx
│   │   ├── cv-export.tsx
│   │   ├── personal-info-editor.tsx
│   │   ├── section-editor.tsx
│   │   ├── add-section-button.tsx
│   │   ├── add-item-button.tsx
│   │   └── items/          # Editores de ítems por tipo
│   ├── ui/                 # Componentes UI reutilizables (shadcn/ui)
│   └── theme-provider.tsx
├── hooks/                  # Custom hooks
│   ├── use-local-storage.ts
│   ├── use-mobile.ts
│   └── use-toast.ts
├── lib/                    # Utilidades
│   └── utils.ts
├── types/                  # Tipos TypeScript
│   └── cv.ts
├── public/                 # Assets estáticos
└── styles/                 # Estilos globales
```

## Instalación y ejecución

```bash
# Instalar dependencias
pnpm install

# Iniciar servidor de desarrollo
pnpm dev

# Build de producción
pnpm build

# Iniciar servidor de producción
pnpm start
```

## Uso

1. Completa la sección **Información Personal**.
2. Agrega secciones (Experiencia, Educación, Habilidades) con el botón **"Agregar sección"**.
3. Dentro de cada sección, agrega ítems con los datos correspondientes.
4. Reordena las secciones arrastrando el icono de agarre (grip).
5. Cambia entre vistas: **Editor**, **Dividido** o **Preview**.
6. Exporta tu CV a **PDF** (imprimir) o **JSON**.
