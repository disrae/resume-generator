import { getBaseResumeHTML, getBodyContent, replaceBodyContent } from './resume-template'

export interface ResumeCustomization {
  summary?: string
  experienceBullets?: Record<string, string[]> // company name -> bullets
  skills?: Record<string, string> // skill category -> skills text
  emphasizedSections?: string[]
  changeSummary?: string[]
  jobSummary?: string
}

// Apply customizations from AI to the HTML template
export const applyCustomizations = (
  customizations: ResumeCustomization,
  baseHTML?: string
): string => {
  let html = baseHTML || getBaseResumeHTML()

  // Apply summary changes
  if (customizations.summary) {
    html = html.replace(
      /(<section class="mb-2">[\s\S]*?<h2[^>]*>Professional Summary<\/h2>[\s\S]*?<p class="text-xs leading-snug">)([\s\S]*?)(<\/p>)/i,
      `$1${customizations.summary}$3`
    )
  }

  // Apply experience bullet changes
  if (customizations.experienceBullets) {
    Object.entries(customizations.experienceBullets).forEach(([company, bullets]) => {
      const bulletHTML = bullets.map(b => `        <li>${b}</li>`).join('\n')
      
      // Find the section with this company and replace the bullets
      const companyRegex = new RegExp(
        `(<p class="font-medium text-gray-700 mb-1 text-xs">${company}<\\/p>[\\s\\S]*?<ul class="list-disc ml-3 space-y-0.5 text-xs leading-tight">)[\\s\\S]*?(<\\/ul>)`,
        'i'
      )
      html = html.replace(companyRegex, `$1\n${bulletHTML}\n      $2`)
    })
  }

  // Apply skills changes
  if (customizations.skills) {
    Object.entries(customizations.skills).forEach(([category, skillsText]) => {
      const categoryRegex = new RegExp(
        `(<p class="font-semibold mb-0.5 text-xs">${category}<\\/p>[\\s\\S]*?<p class="text-xs leading-tight">)[^<]+(</p>)`,
        'i'
      )
      html = html.replace(categoryRegex, `$1${skillsText}$2`)
    })
  }

  return html
}

// Parse AI response and extract customizations
export const parseAICustomizations = (aiResponse: string): ResumeCustomization => {
  try {
    // First try to parse the entire response as JSON
    const parsed = JSON.parse(aiResponse)
    return parsed as ResumeCustomization
  } catch (firstError) {
    // If that fails, try to extract JSON from within the response
    // Look for JSON block between ```json and ``` or just between { and }
    const jsonMatch = aiResponse.match(/```json\s*(\{[\s\S]*?\})\s*```/) ||
                     aiResponse.match(/\{[\s\S]*\}/);

    if (jsonMatch) {
      try {
        const extractedJson = jsonMatch[1] || jsonMatch[0];
        const parsed = JSON.parse(extractedJson);
        console.log('[PARSE] Successfully extracted JSON from response');
        return parsed as ResumeCustomization;
      } catch (secondError) {
        console.error('[PARSE] Failed to parse extracted JSON:', secondError);
      }
    }

    // If all parsing attempts fail, return empty customizations
    console.error('[PARSE] Could not parse AI response as JSON:', firstError, 'Response:', aiResponse.substring(0, 200));
    return {}
  }
}

// Extract resume text content for AI processing
export const extractResumeText = (html: string): string => {
  // Remove HTML tags and get plain text
  const bodyContent = getBodyContent(html)
  const text = bodyContent
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, '')
    .replace(/<[^>]+>/g, '\n')
    .replace(/\n\s*\n/g, '\n')
    .trim()
  
  return text
}

