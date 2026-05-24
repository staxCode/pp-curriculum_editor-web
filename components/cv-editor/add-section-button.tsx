"use client"

import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { CVSection } from "@/types/cv"

interface AddSectionButtonProps {
  onAddSection: (section: CVSection) => void
}

export function AddSectionButton({ onAddSection }: AddSectionButtonProps) {
  const sections = [
    { type: "experience", title: "Experiencia" },
    { type: "education", title: "Educación" },
    { type: "skills", title: "Habilidades" },
  ] as const

  return (
    <div className="space-y-2">
      <p className="text-sm font-medium text-slate-400">Agregar sección:</p>
      <div className="flex flex-wrap gap-2">
        {sections.map(({ type, title }) => (
          <Button
            key={type}
            variant="outline"
            size="sm"
            onClick={() => {
              const newSection: CVSection = {
                id: `${type}-${Date.now()}`,
                type,
                title,
                items: [],
              }
              onAddSection(newSection)
            }}
            className="border-slate-600 text-slate-300 hover:bg-slate-700 hover:text-slate-50"
          >
            <Plus size={16} className="mr-1" />
            {title}
          </Button>
        ))}
      </div>
    </div>
  )
}
