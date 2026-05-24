"use client"

import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import type { PersonalInfo } from "@/types/cv"

interface PersonalInfoEditorProps {
  personalInfo: PersonalInfo
  onUpdate: (data: PersonalInfo) => void
}

export function PersonalInfoEditor({ personalInfo, onUpdate }: PersonalInfoEditorProps) {
  const handleChange = (field: keyof PersonalInfo, value: string) => {
    onUpdate({ ...personalInfo, [field]: value })
  }

  return (
    <div className="grid grid-cols-2 gap-4">
      <div>
        <label className="text-sm text-slate-300 font-medium">Nombre Completo</label>
        <Input
          value={personalInfo.fullName}
          onChange={(e) => handleChange("fullName", e.target.value)}
          className="mt-1 bg-slate-700 border-slate-600 text-white"
          placeholder="Tu nombre"
        />
      </div>
      <div>
        <label className="text-sm text-slate-300 font-medium">Email</label>
        <Input
          value={personalInfo.email}
          onChange={(e) => handleChange("email", e.target.value)}
          className="mt-1 bg-slate-700 border-slate-600 text-white"
          placeholder="tu@email.com"
        />
      </div>
      <div>
        <label className="text-sm text-slate-300 font-medium">Teléfono</label>
        <Input
          value={personalInfo.phone}
          onChange={(e) => handleChange("phone", e.target.value)}
          className="mt-1 bg-slate-700 border-slate-600 text-white"
          placeholder="+34 612 345 678"
        />
      </div>
      <div>
        <label className="text-sm text-slate-300 font-medium">Ubicación</label>
        <Input
          value={personalInfo.location}
          onChange={(e) => handleChange("location", e.target.value)}
          className="mt-1 bg-slate-700 border-slate-600 text-white"
          placeholder="Ciudad, País"
        />
      </div>
      <div className="col-span-2">
        <label className="text-sm text-slate-300 font-medium">Sitio Web</label>
        <Input
          value={personalInfo.website}
          onChange={(e) => handleChange("website", e.target.value)}
          className="mt-1 bg-slate-700 border-slate-600 text-white"
          placeholder="www.tuportfolio.com"
        />
      </div>
      <div className="col-span-2">
        <label className="text-sm text-slate-300 font-medium">Biografía</label>
        <Textarea
          value={personalInfo.bio}
          onChange={(e) => handleChange("bio", e.target.value)}
          className="mt-1 bg-slate-700 border-slate-600 text-white"
          placeholder="Cuéntanos sobre ti..."
          rows={3}
        />
      </div>
    </div>
  )
}
