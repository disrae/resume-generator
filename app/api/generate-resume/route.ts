import { NextRequest, NextResponse } from 'next/server'
import { generateResumeFromJob, applyEditPrompt } from '../../../lib/ai-providers'
import { getBaseResumeHTML } from '../../../lib/resume-template'
import { applyCustomizations, parseAICustomizations } from '../../../lib/resume-customizer'

export async function POST(request: NextRequest) {
  try {
    const { jobDescription, apiKey, provider, action, currentResume, editPrompt } = await request.json()

    console.log(`[API-REQUEST] Resume ${action} request received - Provider: ${provider}`)

    if (!apiKey) {
      return NextResponse.json(
        { error: 'API key is required' },
        { status: 400 }
      )
    }

    let result: string

    if (action === 'edit' && currentResume && editPrompt) {
      console.log(`[API-REQUEST] Processing edit request: "${editPrompt.substring(0, 100)}..."`)
      // Apply edit to existing resume
      const aiResponse = await applyEditPrompt(currentResume, editPrompt, apiKey, provider)
      console.log(`[API-REQUEST] AI Response: ${aiResponse.substring(0, 500)}...`)

      const customizations = parseAICustomizations(aiResponse)
      console.log(`[API-REQUEST] Parsed customizations:`, {
        hasSummary: !!customizations.summary,
        hasExperienceBullets: !!customizations.experienceBullets,
        hasSkills: !!customizations.skills,
        changeSummary: customizations.changeSummary,
        changeSummaryLength: customizations.changeSummary?.length || 0
      })

      result = applyCustomizations(customizations, currentResume)

      // Return both the result and change summary
      const responseData = {
        result,
        changeSummary: customizations.changeSummary || [],
        jobSummary: customizations.jobSummary || ''
      }
      console.log(`[API-REQUEST] Returning response with changeSummary length: ${responseData.changeSummary.length}, jobSummary: "${responseData.jobSummary}"`)
      return NextResponse.json(responseData)
    } else if (action === 'generate' && jobDescription) {
      console.log(`[API-REQUEST] Processing generate request - Job description length: ${jobDescription.length} chars`)
      // Generate new resume from job description
      const baseResume = getBaseResumeHTML()
      const aiResponse = await generateResumeFromJob(jobDescription, baseResume, apiKey, provider)
      console.log(`[API-REQUEST] AI Response: ${aiResponse.substring(0, 500)}...`)

      const customizations = parseAICustomizations(aiResponse)
      console.log(`[API-REQUEST] Parsed customizations:`, {
        hasSummary: !!customizations.summary,
        hasExperienceBullets: !!customizations.experienceBullets,
        hasSkills: !!customizations.skills,
        changeSummary: customizations.changeSummary,
        changeSummaryLength: customizations.changeSummary?.length || 0
      })

      result = applyCustomizations(customizations, baseResume)

      // Return both the result and change summary
      const responseData = {
        result,
        changeSummary: customizations.changeSummary || [],
        jobSummary: customizations.jobSummary || ''
      }
      console.log(`[API-REQUEST] Returning response with changeSummary length: ${responseData.changeSummary.length}, jobSummary: "${responseData.jobSummary}"`)
      return NextResponse.json(responseData)
    } else {
      return NextResponse.json(
        { error: 'Missing required parameters' },
        { status: 400 }
      )
    }

    console.log(`[API-REQUEST] ${action} request completed successfully`)
    return NextResponse.json({ result })

  } catch (error) {
    console.error('Resume generation error:', error)
    return NextResponse.json(
      {
        error: 'Failed to generate resume',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}
