'use client'

import { useState, useEffect } from 'react'
import ApiKeyInput, { AIProvider } from '../components/ApiKeyInput'
import JobInput from '../components/JobInput'
import ResumePreview from '../components/ResumePreview'
import EditPanel from '../components/EditPanel'
import { getBodyContent } from '../lib/resume-template'

type AppStep = 'setup' | 'input' | 'preview'

export default function Home() {
  const [step, setStep] = useState<AppStep>('setup')
  const [apiKey, setApiKey] = useState('')
  const [provider, setProvider] = useState<AIProvider>('openai')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  
  // Resume state
  const [currentResumeHTML, setCurrentResumeHTML] = useState('')
  const [currentChangeSummary, setCurrentChangeSummary] = useState<string[]>([])
  const [jobSummary, setJobSummary] = useState<string>('')

  // Load saved API key and provider on mount
  useEffect(() => {
    const savedProvider = localStorage.getItem('ai_provider') as AIProvider || 'openai'
    const savedOpenAiKey = localStorage.getItem('openai_api_key')
    const savedAnthropicKey = localStorage.getItem('anthropic_api_key')

    let savedKey = ''
    if (savedProvider === 'openai' && savedOpenAiKey) {
      savedKey = savedOpenAiKey
    } else if (savedProvider === 'anthropic' && savedAnthropicKey) {
      savedKey = savedAnthropicKey
    }

    // Also check environment variables as fallback
    if (!savedKey) {
      const envAnthropicKey = process.env.NEXT_PUBLIC_ANTHROPIC_API_KEY
      const envOpenAiKey = process.env.NEXT_PUBLIC_OPENAI_API_KEY

      if (savedProvider === 'anthropic' && envAnthropicKey) {
        savedKey = envAnthropicKey
      } else if (savedProvider === 'openai' && envOpenAiKey) {
        savedKey = envOpenAiKey
      }
    }

    if (savedKey && savedKey.length > 20) {
      setApiKey(savedKey)
      setProvider(savedProvider)
      setStep('input') // Skip setup if we have a valid saved key
    }
  }, [])

  // Check if setup is complete
  const isSetupComplete = apiKey.length > 20

  const handleKeyChange = (key: string, selectedProvider: AIProvider) => {
    console.log('🔑 API Key changed:', { provider: selectedProvider, hasKey: !!key, keyLength: key.length })
    setApiKey(key)
    setProvider(selectedProvider)
  }

  const handleNextFromSetup = () => {
    // Save the selected provider and key to main localStorage when user clicks Next
    if (apiKey.length > 20) {
      localStorage.setItem('ai_api_key', apiKey)
      localStorage.setItem('ai_provider', provider)
      setStep('input')
    }
  }

  const handleGenerateResume = async (jobDesc: string) => {
    setIsLoading(true)
    setError(null)

    try {
      // Call our API route which will proxy to AI providers
      const response = await fetch('/api/generate-resume', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          jobDescription: jobDesc,
          apiKey,
          provider,
          action: 'generate'
        })
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to generate resume')
      }

      const data = await response.json()
      const customizedHTML = data.result

      console.log(`[PAGE] Received generate response:`, {
        hasResult: !!customizedHTML,
        changeSummary: data.changeSummary,
        changeSummaryLength: data.changeSummary?.length || 0,
        jobSummary: data.jobSummary
      })

      setCurrentChangeSummary(data.changeSummary || [])
      setJobSummary(data.jobSummary || '')
      setCurrentResumeHTML(customizedHTML)
      setStep('preview')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate resume')
      console.error('Generation error:', err)
    } finally {
      setIsLoading(false)
    }
  }

  const handleAiEdit = async (editPromptText: string) => {
    setIsLoading(true)
    setError(null)

    try {
      // Call our API route which will proxy to AI providers
      const response = await fetch('/api/generate-resume', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          currentResume: currentResumeHTML,
          editPrompt: editPromptText,
          apiKey,
          provider,
          action: 'edit'
        })
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to apply edit')
      }

      const data = await response.json()
      const updatedHTML = data.result

      console.log(`[PAGE] Received edit response:`, {
        hasResult: !!updatedHTML,
        changeSummary: data.changeSummary,
        changeSummaryLength: data.changeSummary?.length || 0,
        jobSummary: data.jobSummary
      })

      setCurrentChangeSummary(data.changeSummary || [])
      // Preserve existing job summary for edits (same job)
      if (data.jobSummary) {
        setJobSummary(data.jobSummary)
      }
      setCurrentResumeHTML(updatedHTML)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to apply edit')
      console.error('Edit error:', err)
    } finally {
      setIsLoading(false)
    }
  }

  const handleManualEdit = (section: string, content: string) => {
    // Manual editing to be implemented
    console.log('Manual edit:', section, content)
  }

  const handleDownloadPDF = async () => {
    setIsLoading(true)
    setError(null)

    try {
      const response = await fetch('/api/generate-pdf', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          htmlContent: currentResumeHTML
        })
      })

      if (!response.ok) {
        throw new Error('Failed to generate PDF')
      }

      // Download the PDF
      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = 'Daniel_Israel_Resume.pdf'
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to download PDF')
      console.error('Download error:', err)
    } finally {
      setIsLoading(false)
    }
  }

  const handleStartOver = () => {
    setStep('input')
    setCurrentResumeHTML('')
    setError(null)
  }

  const handleChangeApiKey = () => {
    setStep('setup')
    setCurrentResumeHTML('')
    setError(null)
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-900">
              AI Resume Generator
            </h1>
            {isSetupComplete && (
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                {provider === 'openai' ? 'OpenAI' : 'Claude'} connected
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Error Banner */}
      {error && (
        <div className="max-w-7xl mx-auto px-4 py-3 sm:px-6 lg:px-8">
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3">
            <svg className="w-5 h-5 text-red-600 mt-0.5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 9.586 8.707 8.293z" clipRule="evenodd" />
            </svg>
            <div className="flex-1">
              <h3 className="font-semibold text-red-900">Error</h3>
              <p className="text-sm text-red-700 mt-1">{error}</p>
            </div>
            <button
              onClick={() => setError(null)}
              className="text-red-600 hover:text-red-800"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Step Indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-center gap-2">
            <StepIndicator number={1} label="Setup" active={step === 'setup'} completed={isSetupComplete} />
            <div className="w-12 h-0.5 bg-gray-300"></div>
            <StepIndicator number={2} label="Job Input" active={step === 'input'} completed={step === 'preview'} />
            <div className="w-12 h-0.5 bg-gray-300"></div>
            <StepIndicator number={3} label="Customize" active={step === 'preview'} />
          </div>
        </div>

        {/* Step Content */}
        {step === 'setup' && (
          <div className="space-y-6">
            <ApiKeyInput
              onKeyChange={handleKeyChange}
              onNext={handleNextFromSetup}
            />
          </div>
        )}

        {step === 'input' && (
          <div className="space-y-4">
            <button
              onClick={handleChangeApiKey}
              className="text-sm text-gray-600 hover:text-gray-900 flex items-center gap-1"
            >
              ← Change API Key
            </button>
            <JobInput onGenerate={handleGenerateResume} isLoading={isLoading} />
          </div>
        )}

        {step === 'preview' && (
          <div className="space-y-6">
            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3 justify-between items-center bg-white p-4 rounded-lg shadow-sm">
              <button
                onClick={handleStartOver}
                className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                ← Start Over
              </button>
              <button
                onClick={handleDownloadPDF}
                disabled={isLoading}
                className="px-6 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
              >
                {isLoading ? (
                  <>
                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Generating...
                  </>
                ) : (
                  <>
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                    Download PDF
                  </>
                )}
              </button>
            </div>

            {/* Preview and Edit Panel */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Resume Preview */}
              <div className="lg:col-span-2">
                <ResumePreview
                  htmlContent={getBodyContent(currentResumeHTML)}
                  jobSummary={jobSummary}
                />
              </div>

              {/* Edit Panel and Changes */}
              <div className="lg:col-span-1 space-y-4">
                <EditPanel
                  onAiEdit={handleAiEdit}
                  onManualEdit={handleManualEdit}
                  isLoading={isLoading}
                />

                {/* Change Summary */}
                {currentChangeSummary.length > 0 && (
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-start gap-2 mb-3">
                      <svg className="w-5 h-5 text-blue-600 mt-0.5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 000 16 8 8 0 018-8zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                      </svg>
                      <h4 className="font-semibold text-blue-900 text-sm">AI Changes Applied</h4>
                    </div>
                    <ul className="space-y-2">
                      {currentChangeSummary.map((change, idx) => (
                        <li key={idx} className="text-sm text-blue-800 flex items-start gap-2">
                          <span className="text-blue-600 mt-0.5">•</span>
                          <span>{change}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-16 border-t border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-gray-500">
            Built with Next.js • No data stored • Your API key stays in your browser
          </p>
        </div>
      </footer>
    </div>
  )
}

function StepIndicator({ number, label, active, completed }: { number: number; label: string; active?: boolean; completed?: boolean }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all ${
        completed
          ? 'bg-green-500 text-white'
          : active
          ? 'bg-blue-600 text-white'
          : 'bg-gray-200 text-gray-600'
      }`}>
        {completed ? (
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
        ) : (
          number
        )}
      </div>
      <span className={`text-xs font-medium ${active ? 'text-gray-900' : 'text-gray-500'}`}>
        {label}
      </span>
    </div>
  )
}
