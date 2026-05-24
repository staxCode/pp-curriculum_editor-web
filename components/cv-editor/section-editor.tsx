"use client"

import { useSortable } from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"
import { GripVertical, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ExperienceItemEditor } from "./items/experience-item-editor"
import { EducationItemEditor } from "./items/education-item-editor"
import { SkillItemEditor } from "./items/skill-item-editor"
import { AddItemButton } from "./add-item-button"
import type { CVSection } from "@/types/cv"

interface SectionEditorProps {
  section: CVSection
  onUpdate: (section: CVSection) => void
  onDelete: () => void
}

export function SectionEditor({ section, onUpdate, onDelete }: SectionEditorProps) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useSortable({
    id: section.id,
  })

  const style = {
    transform: CSS.Transform.toString(transform),
    opacity: isDragging ? 0.5 : 1,
  }

  const handleAddItem = () => {
    const newItem =
      section.type === "experience"
        ? {
            id: Date.now().toString(),
            company: "",
            position: "",
            startDate: "",
            endDate: "",
            description: "",
          }
        : section.type === "education"
          ? {
              id: Date.now().toString(),
              school: "",
              degree: "",
              year: "",
              description: "",
            }
          : {
              id: Date.now().toString(),
              skill: "",
            }

    onUpdate({
      ...section,
      items: [...section.items, newItem],
    })
  }

  const handleDeleteItem = (itemId: string) => {
    onUpdate({
      ...section,
      items: section.items.filter((item) => item.id !== itemId),
    })
  }

  const handleUpdateItem = (itemId: string, updated: any) => {
    onUpdate({
      ...section,
      items: section.items.map((item) => (item.id === itemId ? updated : item)),
    })
  }

  return (
    <div ref={setNodeRef} style={style} className="bg-slate-800 rounded-lg border border-slate-700 p-6 space-y-4">
      {/* Section Header */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            {...attributes}
            {...listeners}
            className="cursor-grab active:cursor-grabbing text-slate-400 hover:text-slate-300"
          >
            <GripVertical size={20} />
          </button>
          <h3 className="text-lg font-semibold text-slate-50">{section.title}</h3>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={onDelete}
          className="text-red-400 hover:text-red-300 hover:bg-red-950"
        >
          <Trash2 size={18} />
        </Button>
      </div>

      {/* Items */}
      <div className="space-y-4 pl-8">
        {section.items.map((item) => (
          <div key={item.id}>
            {section.type === "experience" && (
              <ExperienceItemEditor
                item={item}
                onUpdate={(updated) => handleUpdateItem(item.id, updated)}
                onDelete={() => handleDeleteItem(item.id)}
              />
            )}
            {section.type === "education" && (
              <EducationItemEditor
                item={item}
                onUpdate={(updated) => handleUpdateItem(item.id, updated)}
                onDelete={() => handleDeleteItem(item.id)}
              />
            )}
            {section.type === "skills" && (
              <SkillItemEditor
                item={item}
                onUpdate={(updated) => handleUpdateItem(item.id, updated)}
                onDelete={() => handleDeleteItem(item.id)}
              />
            )}
          </div>
        ))}
      </div>

      {/* Add Item Button */}
      <div className="pl-8">
        <AddItemButton onClick={handleAddItem} />
      </div>
    </div>
  )
}
