# Arquitectura

## Flujo de datos

```
                     ┌─────────────────────────────┐
                     │      localStorage            │
                     │  clave: "cvData"             │
                     └──────────┬──────────────────┘
                                │
                     ┌──────────▼──────────────────┐
                     │   useLocalStorage<CVData>    │
                     │   (custom hook)              │
                     └──────────┬──────────────────┘
                                │ cvData / setCvData
                                │
              ┌─────────────────┼─────────────────────┐
              │                 │                      │
     ┌────────▼────────┐ ┌─────▼──────┐  ┌───────────▼───┐
     │   CVEditor       │ │ CVPreview  │  │   CVExport     │
     │   (editor)       │ │ (vista)    │  │ (PDF / JSON)   │
     └────────┬─────────┘ └────────────┘  └───────────────┘
              │
    ┌─────────┼────────────┐
    │         │            │
    ▼         ▼            ▼
PersonalInfo  Section    AddSection
Editor       Editor      Button
              │
      ┌───────┼───────┐
      │       │       │
      ▼       ▼       ▼
  Experience Education Skill
  ItemEditor ItemEditor ItemEditor
```

## Modelo de datos (CVData)

```typescript
interface CVData {
  personalInfo: PersonalInfo  // nombre, email, teléfono, ubicación, bio, web
  sections: CVSection[]       // lista de secciones ordenables
}

interface CVSection {
  id: string
  title: string
  type: "experience" | "education" | "skills"
  items: CVItem[]
}
```

## Componentes principales

### Page (`app/page.tsx`)
- Punto de entrada. Gestiona el estado global del CV mediante `useLocalStorage`.
- Controla el layout (editor, split, preview) mediante botones de selección.
- Implementa `DndContext` de dnd-kit para drag-and-drop de secciones.

### CVEditor
- Renderiza `PersonalInfoEditor` y la lista de `SectionEditor`.
- Usa `SortableContext` para habilitar drag-and-drop en las secciones.

### SectionEditor
- Renderiza el header de la sección con botón de drag (grip) y eliminar.
- Renderiza los ítems según el tipo (`ExperienceItemEditor`, `EducationItemEditor`, `SkillItemEditor`).
- Botón para agregar nuevos ítems a la sección.

### CVPreview
- Renderiza una vista previa del CV en estilo documento (fondo blanco, tipografía formal).
- Muestra información personal, experiencias, educación y habilidades.

### CVExport
- Exporta el CV a JSON (descarga de archivo).
- Exporta a PDF (abre ventana de impresión del navegador con HTML formateado).

## Persistencia

Los datos se guardan automáticamente en `localStorage` bajo la clave `"cvData"` mediante el hook `useLocalStorage`. No requiere backend ni base de datos.
