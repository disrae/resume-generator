'use client'

import { useState } from 'react'

export type EditMode = 'ai' | 'manual'

interface EditPanelProps {
  onAiEdit: (prompt: string) => void
  onManualEdit: (section: string, content: string) => void
  isLoading?: boolean
  currentResume?: any
}

export default function EditPanel({ onAiEdit, onManualEdit, isLoading, currentResume }: EditPanelProps) {
  const [mode, setMode] = useState<EditMode>('ai')
  const [aiPrompt, setAiPrompt] = useState('')
  const [editHistory, setEditHistory] = useState<string[]>([])

  const handleAiSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (aiPrompt.trim()) {
      onAiEdit(aiPrompt)
      setEditHistory([...editHistory, aiPrompt])
      setAiPrompt('')
    }
  }


  return (
    <div className="bg-white rounded-lg shadow-lg border border-gray-200">
      {/* Mode Selector */}
      <div className="border-b border-gray-200 p-4">
        <div className="flex gap-2">
          <button
            onClick={() => setMode('ai')}
            className={`flex-1 py-2 px-4 rounded-lg font-medium transition-all ${
              mode === 'ai'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            AI Edits
          </button>
          <button
            onClick={() => setMode('manual')}
            className={`flex-1 py-2 px-4 rounded-lg font-medium transition-all ${
              mode === 'manual'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Manual Edits
          </button>
        </div>
      </div>

      <div className="p-4">
        {mode === 'ai' ? (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tell AI what to change
              </label>
              <form onSubmit={handleAiSubmit}>
                <textarea
                  value={aiPrompt}
                  onChange={(e) => setAiPrompt(e.target.value)}
                  placeholder="e.g., Make the summary shorter and emphasize cloud technologies"
                  rows={3}
                  disabled={isLoading}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none disabled:bg-gray-50"
                />
                <button
                  type="submit"
                  disabled={!aiPrompt.trim() || isLoading}
                  className="mt-2 w-full py-3 px-4 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                >
                  {isLoading ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Applying Changes...
                    </span>
                  ) : (
                    'Apply AI Edit'
                  )}
                </button>
              </form>
            </div>


            {/* Edit History */}
            {editHistory.length > 0 && (
              <div className="mt-4 pt-4 border-t border-gray-200">
                <p className="text-sm font-medium text-gray-700 mb-2">Recent edits:</p>
                <div className="space-y-1">
                  {editHistory.slice(-3).reverse().map((edit, idx) => (
                    <p key={idx} className="text-xs text-gray-600 italic">
                      • {edit}
                    </p>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-sm text-gray-600">
              Manual editing coming soon. For now, use AI prompts to make changes.
            </p>
            <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
              <p className="text-xs text-yellow-800">
                💡 <strong>Tip:</strong> AI edits preserve your existing experience - no fabrication!
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

