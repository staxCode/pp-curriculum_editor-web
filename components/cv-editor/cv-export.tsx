"use client"

import { Download, FileJson } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { CVData } from "@/types/cv"

interface CVExportProps {
  cvData: CVData
}

export function CVExport({ cvData }: CVExportProps) {
  const exportJSON = () => {
    const dataStr = JSON.stringify(cvData, null, 2)
    const dataBlob = new Blob([dataStr], { type: "application/json" })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement("a")
    link.href = url
    link.download = `cv-${cvData.personalInfo.fullName.replace(/\s+/g, "-")}.json`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  const exportPDF = () => {
    const printWindow = window.open("", "", "height=600,width=800")
    if (!printWindow) return

    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>CV - ${cvData.personalInfo.fullName}</title>
        <style>
          body { font-family: Arial, sans-serif; margin: 20px; color: #333; }
          h1 { margin: 0 0 10px 0; font-size: 28px; }
          .bio { font-size: 14px; color: #666; margin-bottom: 15px; }
          .contact { display: flex; gap: 20px; font-size: 12px; margin-bottom: 20px; color: #666; }
          h2 { font-size: 16px; margin: 20px 0 10px 0; border-bottom: 2px solid #333; padding-bottom: 5px; }
          .section-item { margin-bottom: 15px; }
          .item-header { display: flex; justify-content: space-between; font-weight: bold; }
          .item-company { color: #666; font-size: 14px; }
          .item-date { font-size: 12px; color: #999; }
          .item-description { margin-top: 5px; font-size: 13px; color: #555; }
          .skills { display: flex; flex-wrap: wrap; gap: 8px; }
          .skill-tag { background: #f0f0f0; padding: 4px 8px; border-radius: 3px; font-size: 12px; }
        </style>
      </head>
      <body>
        <h1>${cvData.personalInfo.fullName}</h1>
        <div class="bio">${cvData.personalInfo.bio}</div>
        <div class="contact">
          ${cvData.personalInfo.email ? `<span>Email: ${cvData.personalInfo.email}</span>` : ""}
          ${cvData.personalInfo.phone ? `<span>Teléfono: ${cvData.personalInfo.phone}</span>` : ""}
          ${cvData.personalInfo.location ? `<span>Ubicación: ${cvData.personalInfo.location}</span>` : ""}
        </div>

        ${cvData.sections
          .map(
            (section) => `
          <h2>${section.title}</h2>
          ${section.items
            .map((item) => {
              if (section.type === "experience") {
                return `
                <div class="section-item">
                  <div class="item-header">
                    <div>${item.position}</div>
                    <div class="item-date">${item.startDate} - ${item.endDate}</div>
                  </div>
                  <div class="item-company">${item.company}</div>
                  ${item.description ? `<div class="item-description">${item.description}</div>` : ""}
                </div>
              `
              } else if (section.type === "education") {
                return `
                <div class="section-item">
                  <div class="item-header">
                    <div>${item.degree}</div>
                    <div class="item-date">${item.year}</div>
                  </div>
                  <div class="item-company">${item.school}</div>
                  ${item.description ? `<div class="item-description">${item.description}</div>` : ""}
                </div>
              `
              } else {
                return `<span class="skill-tag">${item.skill}</span>`
              }
            })
            .join("")}
          ${section.type === "skills" ? "</div>" : ""}
        `,
          )
          .join("")}
      </body>
      </html>
    `

    printWindow.document.write(htmlContent)
    printWindow.document.close()
    setTimeout(() => {
      printWindow.print()
    }, 250)
  }

  return (
    <div className="flex gap-2">
      <Button onClick={exportPDF} className="bg-blue-600 hover:bg-blue-700 text-white">
        <Download size={18} className="mr-2" />
        PDF
      </Button>
      <Button
        onClick={exportJSON}
        variant="outline"
        className="border-slate-600 text-slate-300 hover:bg-slate-700 hover:text-slate-50 bg-transparent"
      >
        <FileJson size={18} className="mr-2" />
        JSON
      </Button>
    </div>
  )
}
