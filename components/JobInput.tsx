'use client'

import { useState } from 'react'

interface JobInputProps {
  onGenerate: (jobDescription: string) => void
  isLoading?: boolean
}

export default function JobInput({ onGenerate, isLoading }: JobInputProps) {
  const [jobDescription, setJobDescription] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (jobDescription.trim()) {
      onGenerate(jobDescription)
    }
  }

  const exampleText = `Example: Paste the full job description from LinkedIn, Indeed, or any job board.

Include:
• Job title and company
• Required skills and qualifications
• Responsibilities
• Preferred experience`

  return (
    <div className="w-full max-w-2xl mx-auto p-4">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="job-description" className="block text-lg font-semibold mb-2 text-gray-900">
            Job Description
          </label>
          <textarea
            id="job-description"
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            placeholder={exampleText}
            rows={12}
            disabled={isLoading}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-y min-h-[200px] disabled:bg-gray-50 disabled:cursor-not-allowed placeholder-gray-600 text-gray-900"
          />
          <p className="mt-2 text-sm text-gray-700">
            {jobDescription.length} characters
          </p>
        </div>

        <button
          type="submit"
          disabled={!jobDescription.trim() || isLoading}
          className="w-full py-4 px-6 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors text-lg shadow-sm active:scale-[0.98] transform"
        >
          {isLoading ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              Generating Resume...
            </span>
          ) : (
            'Generate Custom Resume'
          )}
        </button>
      </form>

      {/* Tips Section */}
      <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-100">
        <h4 className="font-semibold text-blue-900 mb-2 flex items-center gap-2">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
          </svg>
          Tips for Best Results
        </h4>
        <ul className="text-sm text-blue-800 space-y-1 ml-7">
          <li>• Paste the complete job posting for better customization</li>
          <li>• Include required skills and qualifications</li>
          <li>• On mobile: Use LinkedIn in browser (not app) for easier copying</li>
        </ul>
      </div>
    </div>
  )
}

