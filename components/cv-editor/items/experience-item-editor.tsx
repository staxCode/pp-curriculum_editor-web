"use client"

import { Trash2 } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"

interface ExperienceItemEditorProps {
  item: any
  onUpdate: (item: any) => void
  onDelete: () => void
}

export function ExperienceItemEditor({ item, onUpdate, onDelete }: ExperienceItemEditorProps) {
  return (
    <div className="bg-slate-700 rounded p-4 space-y-3">
      <div className="flex justify-between items-start">
        <div className="flex-1 space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-slate-400">Empresa</label>
              <Input
                value={item.company}
                onChange={(e) => onUpdate({ ...item, company: e.target.value })}
                className="mt-1 bg-slate-600 border-slate-500 text-white text-sm"
                placeholder="Nombre de la empresa"
              />
            </div>
            <div>
              <label className="text-xs text-slate-400">Puesto</label>
              <Input
                value={item.position}
                onChange={(e) => onUpdate({ ...item, position: e.target.value })}
                className="mt-1 bg-slate-600 border-slate-500 text-white text-sm"
                placeholder="Tu posición"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-slate-400">Fecha de inicio</label>
              <Input
                value={item.startDate}
                onChange={(e) => onUpdate({ ...item, startDate: e.target.value })}
                className="mt-1 bg-slate-600 border-slate-500 text-white text-sm"
                placeholder="2021"
              />
            </div>
            <div>
              <label className="text-xs text-slate-400">Fecha de fin</label>
              <Input
                value={item.endDate}
                onChange={(e) => onUpdate({ ...item, endDate: e.target.value })}
                className="mt-1 bg-slate-600 border-slate-500 text-white text-sm"
                placeholder="Presente"
              />
            </div>
          </div>
          <div>
            <label className="text-xs text-slate-400">Descripción</label>
            <Textarea
              value={item.description}
              onChange={(e) => onUpdate({ ...item, description: e.target.value })}
              className="mt-1 bg-slate-600 border-slate-500 text-white text-sm"
              placeholder="Describe tus responsabilidades..."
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
