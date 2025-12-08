export interface ResumeData {
  name: string
  title: string
  contact: {
    email: string
    linkedin: string
    location: string
  }
  summary: string
  experience: ExperienceItem[]
  skills: string[]
  education?: EducationItem[]
}

export interface ExperienceItem {
  position: string
  company: string
  duration: string
  bullets: string[]
}

export interface EducationItem {
  degree: string
  institution: string
  year: string
}

export type AIProvider = 'openai' | 'anthropic'

export interface AIConfig {
  provider: AIProvider
  apiKey: string
}

export interface GenerateResumeRequest {
  jobDescription: string
  baseResume: string
  config: AIConfig
}

export interface EditResumeRequest {
  currentResume: string
  editPrompt: string
  config: AIConfig
}

