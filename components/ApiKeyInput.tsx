'use client'

import { useState, useEffect } from 'react'

export type AIProvider = 'openai' | 'anthropic'

interface ApiKeyInputProps {
  onKeyChange?: (key: string, provider: AIProvider) => void
  onNext?: () => void
}

export default function ApiKeyInput({ onKeyChange, onNext }: ApiKeyInputProps) {
  const [apiKey, setApiKey] = useState('')
  const [provider, setProvider] = useState<AIProvider>('openai')
  const [isValid, setIsValid] = useState(false)
  const [showKey, setShowKey] = useState(false)

  useEffect(() => {
    // Load from localStorage on mount
    const savedProvider = localStorage.getItem('ai_provider') as AIProvider || 'openai'
    const savedOpenAiKey = localStorage.getItem('openai_api_key')
    const savedAnthropicKey = localStorage.getItem('anthropic_api_key')

    setProvider(savedProvider)

    // Load the appropriate key for the saved provider
    if (savedProvider === 'openai' && savedOpenAiKey) {
      setApiKey(savedOpenAiKey)
    } else if (savedProvider === 'anthropic' && savedAnthropicKey) {
      setApiKey(savedAnthropicKey)
    } else {
      // Check for environment variables if no saved key for this provider
      const envAnthropicKey = process.env.NEXT_PUBLIC_ANTHROPIC_API_KEY
      const envOpenAiKey = process.env.NEXT_PUBLIC_OPENAI_API_KEY

      if (savedProvider === 'anthropic' && envAnthropicKey) {
        setApiKey(envAnthropicKey)
      } else if (savedProvider === 'openai' && envOpenAiKey) {
        setApiKey(envOpenAiKey)
      }
    }
  }, [])

  useEffect(() => {
    // Simple validation - check if key looks valid
    const isValidKey = apiKey.length > 20
    setIsValid(isValidKey)

    // Save key per provider (but don't auto-save to the main key until Next is clicked)
    if (isValidKey) {
      if (provider === 'openai') {
        localStorage.setItem('openai_api_key', apiKey)
      } else if (provider === 'anthropic') {
        localStorage.setItem('anthropic_api_key', apiKey)
      }
    }

    // Notify parent about key changes (don't auto-save main key)
    onKeyChange?.(apiKey, provider)
  }, [apiKey, provider, onKeyChange])

  const handleProviderChange = (newProvider: AIProvider) => {
    setProvider(newProvider)
    localStorage.setItem('ai_provider', newProvider)

    // Load the appropriate key for the new provider
    if (newProvider === 'openai') {
      const savedKey = localStorage.getItem('openai_api_key')
      setApiKey(savedKey || '')
    } else if (newProvider === 'anthropic') {
      const savedKey = localStorage.getItem('anthropic_api_key')
      setApiKey(savedKey || '')
    }
  }

  const getKeyPlaceholder = () => {
    switch (provider) {
      case 'openai':
        return 'sk-...'
      case 'anthropic':
        return 'sk-ant-...'
    }
  }

  const getProviderLink = () => {
    switch (provider) {
      case 'openai':
        return 'https://platform.openai.com/api-keys'
      case 'anthropic':
        return 'https://console.anthropic.com/settings/keys'
    }
  }

  return (
    <div className="w-full max-w-2xl mx-auto p-4 bg-white rounded-lg shadow-sm border border-gray-200">
      <h3 className="text-lg font-semibold mb-3">AI Provider Setup</h3>
      
      {/* Provider Selection */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Select Provider
        </label>
        <div className="flex gap-2">
          <button
            onClick={() => handleProviderChange('openai')}
            className={`flex-1 py-2 px-4 rounded-lg border-2 transition-all ${
              provider === 'openai'
                ? 'border-blue-500 bg-blue-50 text-blue-700'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            OpenAI (GPT-4)
          </button>
          <button
            onClick={() => handleProviderChange('anthropic')}
            className={`flex-1 py-2 px-4 rounded-lg border-2 transition-all ${
              provider === 'anthropic'
                ? 'border-blue-500 bg-blue-50 text-blue-700'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            Anthropic (Claude)
          </button>
        </div>
      </div>

      {/* API Key Input */}
      <div className="mb-3">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          API Key
        </label>
        <div className="relative">
          <input
            type={showKey ? 'text' : 'password'}
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            placeholder={getKeyPlaceholder()}
            className="w-full px-4 py-3 pr-20 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <button
            type="button"
            onClick={() => setShowKey(!showKey)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-500 hover:text-gray-700"
          >
            {showKey ? 'Hide' : 'Show'}
          </button>
        </div>
        {isValid && (
          <p className="mt-2 text-sm text-green-600 flex items-center gap-1">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            API key looks valid
          </p>
        )}
      </div>

      {/* Help Text */}
      <p className="text-xs text-gray-500">
        Don't have an API key?{' '}
        <a
          href={getProviderLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 hover:underline"
        >
          Get one here
        </a>
      </p>

      {/* Next Button */}
      <div className="mt-6 flex justify-end">
        <button
          onClick={onNext}
          disabled={!isValid}
          className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed disabled:text-gray-500 transition-colors text-base shadow-sm active:scale-[0.98] transform"
        >
          Continue to Job Input →
        </button>
      </div>
    </div>
  )
}

