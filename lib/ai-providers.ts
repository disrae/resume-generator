import { AIProvider } from '../types/resume'
import { extractResumeText } from './resume-customizer'

const SYSTEM_PROMPT = `You are a resume customization assistant. Your job is to tailor resumes for specific job postings.

CRITICAL RULES:
1. NEVER fabricate, invent, or exaggerate experience, skills, or technologies
2. ONLY emphasize, rephrase, and reorder EXISTING content from the baseline resume
3. If the job requires a skill the candidate doesn't have, DO NOT add it
4. Focus on highlighting relevant existing experience that matches the job requirements

Return ONLY valid JSON in this exact format:
{
  "summary": "Updated professional summary text...",
  "experienceBullets": {
    "CompanyName": ["bullet 1", "bullet 2", "bullet 3"]
  },
  "skills": {
    "Languages": "Updated skills text",
    "Mobile & Frontend": "Updated skills text"
  },
  "changeSummary": [
    "Changed summary to emphasize leadership experience",
    "Rephrased bullet points for better impact",
    "Updated skills section to highlight relevant technologies"
  ],
  "jobSummary": "Full-stack developer: 2+ years Node.js/TypeScript, React, AWS, database design, API development"
}

IMPORTANT: Always include ALL sections in the JSON response, even if empty. If no changes are needed, return empty arrays/objects but still include all keys. Always include a non-empty "changeSummary" array explaining what you changed (or ["No changes were needed for this job description"] if nothing was modified). Always include a "jobSummary" field with a brief, readable summary of the key requirements from the job description including experience levels, technologies, and role focus (max 15 words).`

interface OpenAIMessage {
  role: 'system' | 'user' | 'assistant'
  content: string
}

interface AnthropicMessage {
  role: 'user' | 'assistant'
  content: string
}

// OpenAI API call
async function callOpenAI(
  messages: OpenAIMessage[],
  apiKey: string,
  model: string = 'gpt-3.5-turbo'
): Promise<string> {
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model,
      messages,
      temperature: 0.7,
      response_format: { type: 'json_object' }
    }),
  })

  if (!response.ok) {
    const error = await response.json()
    throw new Error(`OpenAI API error: ${error.error?.message || 'Unknown error'}`)
  }

  const data = await response.json()
  return data.choices[0].message.content
}

// Anthropic API call
async function callAnthropic(
  messages: AnthropicMessage[],
  apiKey: string,
  model: string = 'claude-haiku-4-5-20251001'
): Promise<string> {
  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model,
      max_tokens: 4096,
      system: SYSTEM_PROMPT,
      messages,
    }),
  })

  if (!response.ok) {
    const error = await response.json()
    throw new Error(`Anthropic API error: ${error.error?.message || 'Unknown error'}`)
  }

  const data = await response.json()
  return data.content[0].text
}

// Main function to generate resume from job description
export async function generateResumeFromJob(
  jobDescription: string,
  baseResumeHTML: string,
  apiKey: string,
  provider: AIProvider
): Promise<string> {
  const baseResumeText = extractResumeText(baseResumeHTML)

  console.log(`[AI-PROVIDER] Generating resume from job description using ${provider}`)
  
  const userPrompt = `Here is the baseline resume:

${baseResumeText}

---

Here is the job description to tailor the resume for:

${jobDescription}

---

Please customize the resume for this job. Remember:
- Only use existing experience and skills from the baseline resume
- Never fabricate or add skills/experience that aren't already present
- Emphasize and rephrase relevant existing content
- Return valid JSON with only the sections that need changes
- Always include a "changeSummary" array with bullet points explaining what you changed from the original`

  let response: string

  if (provider === 'openai') {
    console.log(`[AI-PROVIDER] Sending prompt to OpenAI GPT-3.5-turbo`)
    console.log(`[AI-PROVIDER] Prompt: ${userPrompt.substring(0, 200)}...`)
    response = await callOpenAI(
      [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: userPrompt }
      ],
      apiKey
    )
  } else {
    console.log(`[AI-PROVIDER] Sending prompt to Anthropic Claude`)
    console.log(`[AI-PROVIDER] Prompt: ${userPrompt.substring(0, 200)}...`)
    response = await callAnthropic(
      [{ role: 'user', content: userPrompt }],
      apiKey
    )
  }

  return response
}

// Apply edit prompt to existing resume
export async function applyEditPrompt(
  currentResumeHTML: string,
  editPrompt: string,
  apiKey: string,
  provider: AIProvider
): Promise<string> {
  const currentResumeText = extractResumeText(currentResumeHTML)

  console.log(`[AI-PROVIDER] Applying edit prompt using ${provider}: "${editPrompt}"`)
  
  const userPrompt = `Here is the current resume:

${currentResumeText}

---

The user wants to make this change: ${editPrompt}

Please apply this edit to the resume. Remember:
- Only use existing experience and skills - never fabricate
- Return valid JSON with only the sections that need changes
- Always include a "changeSummary" array with bullet points explaining what you changed from the original`

  let response: string

  if (provider === 'openai') {
    console.log(`[AI-PROVIDER] Sending edit prompt to OpenAI GPT-3.5-turbo`)
    console.log(`[AI-PROVIDER] Prompt: ${userPrompt.substring(0, 200)}...`)
    response = await callOpenAI(
      [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: userPrompt }
      ],
      apiKey
    )
  } else {
    console.log(`[AI-PROVIDER] Sending edit prompt to Anthropic Claude`)
    console.log(`[AI-PROVIDER] Prompt: ${userPrompt.substring(0, 200)}...`)
    response = await callAnthropic(
      [{ role: 'user', content: userPrompt }],
      apiKey
    )
  }

  return response
}

