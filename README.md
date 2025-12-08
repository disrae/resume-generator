# AI Resume Generator - Mobile Web App

A mobile-friendly web application for generating custom resumes tailored to job descriptions using AI.

## Features

- 🤖 **AI-Powered Customization**: Uses OpenAI or Anthropic Claude to tailor your resume to specific job postings
- 📱 **Mobile-First Design**: Optimized for use on mobile devices (works great on desktop too)
- 🔒 **Privacy-Focused**: Your API key stays in your browser, no data stored on servers
- 📄 **PDF Generation**: Download professional PDFs ready for submission
- ✏️ **Iterative Editing**: Make changes via AI prompts or manual edits
- 🎯 **ATS-Friendly**: Maintains ATS-optimized structure

## Architecture

- **Frontend**: Next.js 16 with React 19, AI calls proxied through backend API routes
- **Backend**: Single API route for PDF generation only (using Puppeteer)
- **AI Models**: OpenAI GPT-3.5-turbo (cost-effective) or Anthropic Claude Haiku 4.5 (latest)
- **Auth**: None needed - users bring their own AI API keys

## Setup

1. Install dependencies:
```bash
npm install
```

2. Run development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

1. **Setup API Key**: Enter your OpenAI or Anthropic API key (stored locally in browser)
2. **Paste Job Description**: Copy a job posting from LinkedIn, Indeed, etc.
3. **Generate Resume**: AI customizes your resume for the job
4. **Edit & Refine**: Use AI prompts to make adjustments
5. **Download PDF**: Get your tailored resume as a PDF

## Mobile Usage Tips

- Use LinkedIn in your mobile browser (not the app) for easier job description copying
- Job descriptions can be pasted directly from most job boards
- The app works offline once loaded (except for AI calls and PDF generation)

## Environment Variables (Optional)

No environment variables are required! The app uses client-side API calls with user-provided keys.

**For Development Convenience:**
You can pre-populate API keys by copying `env.local.template` to `.env.local`:

```bash
cp env.local.template .env.local
```

Then edit `.env.local` with your keys:

```bash
# .env.local
NEXT_PUBLIC_OPENAI_API_KEY=sk-your-openai-key-here
NEXT_PUBLIC_ANTHROPIC_API_KEY=sk-ant-your-anthropic-key-here
```

The app will automatically use these keys if no saved keys exist in localStorage. Users can still override them manually.

⚠️ **Security Note:** These are exposed client-side. In production, it's safer to let users enter their own keys.

## Deployment

Deploy to Vercel with one click:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/resume-site)

## Dependencies

- `next`: React framework
- `react` & `react-dom`: UI library
- `puppeteer`: PDF generation (server-side only)
- `tailwindcss`: Styling

## Project Structure

```
resume-site/
├── app/
│   ├── api/
│   │   └── generate-pdf/route.ts    # PDF generation API
│   ├── page.tsx                      # Main app page
│   └── layout.tsx                    # App layout
├── components/
│   ├── ApiKeyInput.tsx               # API key management
│   ├── JobInput.tsx                  # Job description input
│   ├── ResumePreview.tsx             # HTML resume preview
│   └── EditPanel.tsx                 # AI/manual editing interface
├── lib/
│   ├── ai-providers.ts               # OpenAI & Claude integrations
│   ├── resume-template.ts            # Base resume HTML template
│   └── resume-customizer.ts          # Apply AI edits to HTML
└── types/
    └── resume.ts                     # TypeScript types
```

## Related Projects

This project is the web/mobile version of [AI Resume Generator](https://github.com/disrae/resume), which uses a CLI-based workflow.

## License

MIT
