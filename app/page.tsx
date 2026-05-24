"use client"

import { useState } from "react"
import { DndContext, type DragEndEvent, closestCenter } from "@dnd-kit/core"
import { Button } from "@/components/ui/button"
import { CVEditor } from "@/components/cv-editor/cv-editor"
import { CVPreview } from "@/components/cv-editor/cv-preview"
import { CVExport } from "@/components/cv-editor/cv-export"
import { useLocalStorage } from "@/hooks/use-local-storage"
import type { CVData } from "@/types/cv"

export default function Home() {
  const [cvData, setCvData] = useLocalStorage<CVData>("cvData", {
    personalInfo: {
      fullName: "Juan Pérez",
      email: "juan@example.com",
      phone: "+34 612 345 678",
      location: "Madrid, España",
      bio: "Desarrollador Full Stack con 5 años de experiencia",
      website: "www.juanperez.com",
    },
    sections: [
      {
        id: "experience",
        title: "Experiencia",
        type: "experience",
        items: [
          {
            id: "1",
            company: "Tech Company",
            position: "Senior Developer",
            startDate: "2021",
            endDate: "Presente",
            description: "Lideré el equipo de desarrollo en proyectos críticos",
          },
        ],
      },
      {
        id: "education",
        title: "Educación",
        type: "education",
        items: [
          {
            id: "1",
            school: "Universidad Autónoma de Madrid",
            degree: "Ingeniería Informática",
            year: "2018",
            description: "Especialidad en Desarrollo de Software",
          },
        ],
      },
      {
        id: "skills",
        title: "Habilidades",
        type: "skills",
        items: [
          { id: "1", skill: "React" },
          { id: "2", skill: "Next.js" },
          { id: "3", skill: "TypeScript" },
          { id: "4", skill: "Node.js" },
        ],
      },
    ],
  })

  const [selectedLayout, setSelectedLayout] = useState<"editor" | "split" | "preview">("split")

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event
    if (over && active.id !== over.id) {
      setCvData((prev) => {
        const sections = [...prev.sections]
        const oldIndex = sections.findIndex((s) => s.id === active.id)
        const newIndex = sections.findIndex((s) => s.id === over.id)

        if (oldIndex >= 0 && newIndex >= 0) {
          ;[sections[oldIndex], sections[newIndex]] = [sections[newIndex], sections[oldIndex]]
        }
        return { ...prev, sections }
      })
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Header */}
      <div className="border-b border-slate-800 bg-slate-950/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-slate-50">CV Builder</h1>
            <p className="text-sm text-slate-400">Crea tu currículum de forma modular</p>
          </div>
          <CVExport cvData={cvData} />
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Layout Controls */}
        <div className="flex gap-2 mb-6">
          <Button
            variant={selectedLayout === "editor" ? "default" : "outline"}
            onClick={() => setSelectedLayout("editor")}
            className="bg-slate-700 hover:bg-slate-600 text-white border-slate-600"
          >
            Editor
          </Button>
          <Button
            variant={selectedLayout === "split" ? "default" : "outline"}
            onClick={() => setSelectedLayout("split")}
            className="bg-slate-700 hover:bg-slate-600 text-white border-slate-600"
          >
            Dividido
          </Button>
          <Button
            variant={selectedLayout === "preview" ? "default" : "outline"}
            onClick={() => setSelectedLayout("preview")}
            className="bg-slate-700 hover:bg-slate-600 text-white border-slate-600"
          >
            Preview
          </Button>
        </div>

        {/* Editor Layout */}
        <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <div className={selectedLayout === "split" ? "grid grid-cols-2 gap-6" : ""}>
            {/* Editor Side */}
            {(selectedLayout === "editor" || selectedLayout === "split") && (
              <div className="space-y-4">
                <CVEditor cvData={cvData} setCvData={setCvData} />
              </div>
            )}

            {/* Preview Side */}
            {(selectedLayout === "preview" || selectedLayout === "split") && (
              <div>
                <CVPreview cvData={cvData} />
              </div>
            )}
          </div>
        </DndContext>
      </div>
    </div>
  )
}
