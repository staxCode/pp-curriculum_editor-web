"use client"
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable"
import { PersonalInfoEditor } from "./personal-info-editor"
import { SectionEditor } from "./section-editor"
import { AddSectionButton } from "./add-section-button"
import type { CVData } from "@/types/cv"

interface CVEditorProps {
  cvData: CVData
  setCvData: (data: CVData | ((prev: CVData) => CVData)) => void
}

export function CVEditor({ cvData, setCvData }: CVEditorProps) {
  return (
    <div className="space-y-6">
      {/* Personal Info */}
      <div className="bg-slate-800 rounded-lg border border-slate-700 p-6">
        <h2 className="text-lg font-semibold text-slate-50 mb-4">Información Personal</h2>
        <PersonalInfoEditor
          personalInfo={cvData.personalInfo}
          onUpdate={(updated) => setCvData((prev) => ({ ...prev, personalInfo: updated }))}
        />
      </div>

      {/* Sections */}
      <div className="space-y-4">
        <SortableContext items={cvData.sections.map((s) => s.id)} strategy={verticalListSortingStrategy}>
          {cvData.sections.map((section) => (
            <SectionEditor
              key={section.id}
              section={section}
              onUpdate={(updated) =>
                setCvData((prev) => ({
                  ...prev,
                  sections: prev.sections.map((s) => (s.id === section.id ? updated : s)),
                }))
              }
              onDelete={() =>
                setCvData((prev) => ({
                  ...prev,
                  sections: prev.sections.filter((s) => s.id !== section.id),
                }))
              }
            />
          ))}
        </SortableContext>
      </div>

      {/* Add Section Button */}
      <AddSectionButton
        onAddSection={(newSection) =>
          setCvData((prev) => ({
            ...prev,
            sections: [...prev.sections, newSection],
          }))
        }
      />
    </div>
  )
}
