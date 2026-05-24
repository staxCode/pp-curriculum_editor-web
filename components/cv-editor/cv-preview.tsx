"use client"

import type { CVData } from "@/types/cv"

interface CVPreviewProps {
  cvData: CVData
}

export function CVPreview({ cvData }: CVPreviewProps) {
  return (
    <div className="bg-white text-gray-900 rounded-lg shadow-2xl p-8 sticky top-24 max-h-[calc(100vh-120px)] overflow-y-auto">
      {/* Header */}
      <div className="mb-6 pb-6 border-b-2 border-gray-300">
        <h1 className="text-3xl font-bold text-gray-900">{cvData.personalInfo.fullName}</h1>
        <p className="text-lg text-gray-600 mt-1">{cvData.personalInfo.bio}</p>

        <div className="flex flex-wrap gap-4 mt-4 text-sm text-gray-600">
          {cvData.personalInfo.email && <div>📧 {cvData.personalInfo.email}</div>}
          {cvData.personalInfo.phone && <div>📱 {cvData.personalInfo.phone}</div>}
          {cvData.personalInfo.location && <div>📍 {cvData.personalInfo.location}</div>}
          {cvData.personalInfo.website && <div>🌐 {cvData.personalInfo.website}</div>}
        </div>
      </div>

      {/* Sections */}
      <div className="space-y-6">
        {cvData.sections.map((section) => (
          <div key={section.id}>
            <h2 className="text-2xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-gray-300">{section.title}</h2>

            <div className="space-y-4">
              {section.items.map((item) => (
                <div key={item.id}>
                  {section.type === "experience" && (
                    <div>
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-bold text-gray-900">{item.position}</h3>
                          <p className="text-gray-600">{item.company}</p>
                        </div>
                        <div className="text-sm text-gray-500">
                          {item.startDate} - {item.endDate}
                        </div>
                      </div>
                      {item.description && <p className="text-gray-700 mt-2 text-sm">{item.description}</p>}
                    </div>
                  )}

                  {section.type === "education" && (
                    <div>
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-bold text-gray-900">{item.degree}</h3>
                          <p className="text-gray-600">{item.school}</p>
                        </div>
                        <div className="text-sm text-gray-500">{item.year}</div>
                      </div>
                      {item.description && <p className="text-gray-700 mt-2 text-sm">{item.description}</p>}
                    </div>
                  )}

                  {section.type === "skills" && (
                    <div className="inline-block mr-3 mb-2">
                      <span className="bg-gray-200 text-gray-900 px-3 py-1 rounded text-sm font-medium">
                        {item.skill}
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
