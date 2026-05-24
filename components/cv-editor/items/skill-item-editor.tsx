"use client"

import { Trash2 } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

interface SkillItemEditorProps {
  item: any
  onUpdate: (item: any) => void
  onDelete: () => void
}

export function SkillItemEditor({ item, onUpdate, onDelete }: SkillItemEditorProps) {
  return (
    <div className="flex gap-2 items-end">
      <div className="flex-1">
        <label className="text-xs text-slate-400">Habilidad</label>
        <Input
          value={item.skill}
          onChange={(e) => onUpdate({ ...item, skill: e.target.value })}
          className="mt-1 bg-slate-700 border-slate-600 text-white text-sm"
          placeholder="Ej: React, TypeScript..."
        />
      </div>
      <Button variant="ghost" size="sm" onClick={onDelete} className="text-red-400 hover:text-red-300 hover:bg-red-950">
        <Trash2 size={16} />
      </Button>
    </div>
  )
}
