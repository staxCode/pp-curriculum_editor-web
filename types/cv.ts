export interface PersonalInfo {
  fullName: string
  email: string
  phone: string
  location: string
  bio: string
  website: string
}

export interface CVItem {
  id: string
  [key: string]: any
}

export interface CVSection {
  id: string
  title: string
  type: "experience" | "education" | "skills"
  items: CVItem[]
}

export interface CVData {
  personalInfo: PersonalInfo
  sections: CVSection[]
}
