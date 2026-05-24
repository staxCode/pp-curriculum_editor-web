"use client"

import { Trash2 } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"

interface EducationItemEditorProps {
  item: any
  onUpdate: (item: any) => void
  onDelete: () => void
}

export function EducationItemEditor({ item, onUpdate, onDelete }: EducationItemEditorProps) {
  return (
    <div className="bg-slate-700 rounded p-4 space-y-3">
      <div className="flex justify-between items-start">
        <div className="flex-1 space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-slate-400">Institución</label>
              <Input
                value={item.school}
                onChange={(e) => onUpdate({ ...item, school: e.target.value })}
                className="mt-1 bg-slate-600 border-slate-500 text-white text-sm"
                placeholder="Universidad o institución"
              />
            </div>
            <div>
              <label className="text-xs text-slate-400">Título</label>
              <Input
                value={item.degree}
                onChange={(e) => onUpdate({ ...item, degree: e.target.value })}
                className="mt-1 bg-slate-600 border-slate-500 text-white text-sm"
                placeholder="Grado académico"
              />
            </div>
          </div>
          <div>
            <label className="text-xs text-slate-400">Año</label>
            <Input
              value={item.year}
              onChange={(e) => onUpdate({ ...item, year: e.target.value })}
              className="mt-1 bg-slate-600 border-slate-500 text-white text-sm"
              placeholder="2018"
            />
          </div>
          <div>
            <label className="text-xs text-slate-400">Descripción</label>
            <Textarea
              value={item.description}
              onChange={(e) => onUpdate({ ...item, description: e.target.value })}
              className="mt-1 bg-slate-600 border-slate-500 text-white text-sm"
              placeholder="Detalles adicionales..."
              rows={2}
            />
          </div>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={onDelete}
          className="text-red-400 hover:text-red-300 hover:bg-red-950 ml-2"
        >
          <Trash2 size={16} />
        </Button>
      </div>
    </div>
  )
}
