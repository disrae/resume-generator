// Baseline resume template from generator/index.html
export const getBaseResumeHTML = () => `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Daniel Israel - Resume</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
  <style>
    body { font-family: 'Inter', system-ui, sans-serif; }
    @media print {
      body {
        -webkit-print-color-adjust: exact;
        print-color-adjust: exact;
        font-size: 11px !important;
        line-height: 1.2 !important;
      }
      .page-break { page-break-before: always; }
      h1 { font-size: 22px !important; }
      h2 { font-size: 15px !important; }
      h3 { font-size: 12px !important; }
      p, li { font-size: 10px !important; line-height: 1.1 !important; }
      .text-xs { font-size: 8px !important; }
      .text-sm { font-size: 9px !important; }
      .text-base { font-size: 12px !important; }
      .text-lg { font-size: 14px !important; }
      .mb-4 { margin-bottom: 0.75rem !important; }
      .mb-3 { margin-bottom: 0.5rem !important; }
      .mb-2 { margin-bottom: 0.375rem !important; }
      .mb-1 { margin-bottom: 0.25rem !important; }
    }
  </style>
</head>

<body class="max-w-3xl mx-auto p-4 bg-white text-gray-900 leading-tight">

  <!-- HEADER -->
  <header class="text-center mb-2 border-b-2 border-gray-800 pb-2">
    <h1 class="text-3xl font-bold">Daniel Israel</h1>
    <p class="text-base mt-1">Software Developer</p>
    <p class="mt-0.5 text-sm">
      danny.israel@gmail.com | linkedin.com/in/daniel-israel-software-dev | Vancouver, BC, Canada
    </p>
  </header>

  <!-- PROFESSIONAL SUMMARY (ATS-friendly) -->
  <section class="mb-2">
    <h2 class="text-lg font-bold mb-1 border-b-2 border-gray-300 pb-1">Professional Summary</h2>
    <p class="text-xs leading-snug">
      Full-stack engineer with expertise in Python, React, Redux, and AI/ML integration. Proven experience building AI-powered
      applications with scalable cloud architectures, data pipelines, and LLM-driven features. Passionate about leveraging
      machine learning to transform user experiences and automate complex workflows in production environments.
    </p>
  </section>

  <!-- EXPERIENCE -->
  <section class="mb-4">
    <h2 class="text-lg font-bold mb-2 border-b-2 border-gray-300 pb-1">Professional Experience</h2>

    <div class="mb-3">
      <div class="flex justify-between items-start mb-0.5">
        <p class="text-base font-semibold">Senior Full Stack Developer</p>
        <span class="text-gray-800 text-xs">Nov 2025 – Present</span>
      </div>
      <p class="font-medium text-gray-800 mb-1 text-xs">InsightLabs</p>
      <ul class="list-disc ml-3 space-y-0.5 text-xs leading-tight">
        <li>Customers can connect their zendesk support platform to dynamically import support tickets into the app as they are resolved.</li>
        <li>Built a customer facing automation framework for customers to run specified anlyses on dynamic data on a schedule of their choosing.</li>
        <li>Implemented multi-format file upload system with drag-and-drop UI, real-time progress tracking, and document parsing</li>
        <li>Optimized cloud infrastructure using Firebase/Cloud Functions, resolved storage leaks, and improved system reliability</li>
        <li>Enhanced dashboard with standardized UI components, modal navigation, and comprehensive design system</li>
      </ul>
    </div>

    <div class="mb-3">
      <div class="flex justify-between items-start mb-0.5">
        <h3 class="text-base font-semibold">Mobile Developer</h3>
        <span class="text-gray-800 text-xs">Jan 2025 – Oct 2025</span>
      </div>
      <p class="font-medium text-gray-800 mb-1 text-xs">Secrets AI</p>
      <ul class="list-disc ml-3 space-y-0.5 text-xs leading-tight">
        <li>Built AI companion app from scratch with React Native, Expo for pixel-perfect UX</li>
        <li>Integrated in-app purchases and backend systems for monetization</li>
        <li>Utilized Expo deployment tools for efficient version management</li>
      </ul>
    </div>

    <div class="mb-3">
      <div class="flex justify-between items-start mb-0.5">
        <h3 class="text-base font-semibold">Mobile Front End Developer</h3>
        <span class="text-gray-800 text-xs">Jul 2023 – Dec 2024</span>
      </div>
      <p class="font-medium text-gray-800 mb-1 text-xs">Goose Insurance Services</p>
      <ul class="list-disc ml-3 space-y-0.5 text-xs leading-tight">
        <li>Fixed push notifications and contributed to open-source package</li>
        <li>Rebuilt website with Astro JS, reducing load times from 8s to milliseconds, cutting costs 90%</li>
        <li>Rewrote React Native components following senior patterns for maintainable code</li>
        <li>Designed Redux-controlled UI components and flexible backend solutions</li>
      </ul>
    </div>

  </section>

  <!-- ADDITIONAL EXPERIENCE -->
  <section class="mb-4">
    <div class="mb-3">
      <div class="flex justify-between items-start mb-0.5">
        <h3 class="text-base font-semibold">Full Stack Developer</h3>
        <span class="text-gray-800 text-xs">May 2020 – Sep 2023</span>
      </div>
      <p class="font-medium text-gray-800 mb-1 text-xs">PhoneMe Project UBC</p>
      <ul class="list-disc ml-3 space-y-0.5 text-xs leading-tight">
        <li>Migrated to Firebase serverless architecture, reducing costs by 97%</li>
        <li>Built offline-capable poem creation with media upload and 3D search</li>
        <li>Developed responsive UI with Next.js and Tailwind for cross-device compatibility</li>
      </ul>
    </div>
  </section>

  <!-- EDUCATION -->
  <section class="mb-3">
    <h2 class="text-lg font-bold mb-2 border-b-2 border-gray-300 pb-1">Education</h2>

    <div class="mb-2">
      <div class="flex justify-between items-start mb-0.5">
        <h3 class="text-sm font-semibold">Bachelor of Computer Science</h3>
        <span class="text-gray-800 text-xs">2018 – 2022</span>
      </div>
      <p class="font-medium text-gray-800 text-xs">University of British Columbia</p>
      <p class="text-xs leading-tight">Algorithms, ML, computer vision. Java, C/C++, Python, Haskell, TypeScript. 3rd place hackathon 2019.</p>
    </div>

    <div class="mb-2">
      <div class="flex justify-between items-start mb-0.5">
        <h3 class="text-sm font-semibold">Bachelor of Applied Human Sciences</h3>
        <span class="text-gray-800 text-xs">2009 – 2014</span>
      </div>
      <p class="font-medium text-gray-800 text-xs">Concordia University – Montreal, QC</p>
      <p class="text-xs leading-tight">Dean's List. Research Assistant, Teaching Assistant. Presented at SSHRC conference.</p>
    </div>
  </section>

  <!-- TECHNICAL SKILLS -->
  <section class="mb-2">
    <h2 class="text-lg font-bold mb-1 border-b-2 border-gray-300 pb-1">Technical Skills</h2>
    <div class="grid grid-cols-2 gap-1">
      <div>
        <p class="font-semibold mb-0.5 text-xs">Languages</p>
        <p class="text-xs leading-tight">TypeScript, JavaScript, Python, Java, C/C++</p>
      </div>
      <div>
        <p class="font-semibold mb-0.5 text-xs">Mobile & Frontend</p>
        <p class="text-xs leading-tight">React Native, Expo, Next.js, Tailwind, Redux, AstroJS</p>
      </div>
      <div>
        <p class="font-semibold mb-0.5 text-xs">Backend & Tools</p>
        <p class="text-xs leading-tight">Firebase, GCP, Flask, Node.js, Git, ML</p>
      </div>
      <div>
        <p class="font-semibold mb-0.5 text-xs">Platforms</p>
        <p class="text-xs leading-tight">EAS, Convex, Push Notifications, In-App Purchases, AppStore, PlayStore</p>
      </div>
    </div>
  </section>

  <!-- PROJECTS -->
  <section class="mb-2">
    <h2 class="text-lg font-bold mb-1 border-b-2 border-gray-300 pb-1">Projects</h2>
    <div class="text-xs space-y-0.5 leading-tight">
      <p><strong><a href="https://github.com/disrae/resume" class="text-blue-600 hover:text-blue-800">AI Resume Generator</a>:</strong> Open-source tool for creating ATS-optimized resumes using AI-powered natural language editing and automated PDF generation</p>
      <p><strong><a href="https://apps.apple.com/us/app/wepickle/id6754783496?platform=vision" class="text-blue-600 hover:text-blue-800">WePickle</a>:</strong> Mobile/web app for pickleball community with court check-ins, scheduling, skills tracking</p>
      <p><strong><a href="https://falcontopo.com" class="text-blue-600 hover:text-blue-800">FalconTopo</a>:</strong> 3D climbing cliff visualization to replace traditional guidebooks</p>
      <p><strong><a href="https://chat-plan-ai.vercel.app/en-ca" class="text-blue-600 hover:text-blue-800">ChatPlanAI</a>:</strong> LLM-integrated chat application for document generation and editing</p>
      <p><strong><a href="https://www.gooseinsurance.com/en-ca/" class="text-blue-600 hover:text-blue-800">Goose Insurance</a>:</strong> High-performance insurance website rebuilt with Astro JS, reducing load times by 99%</p>
      <p><strong><a href="https://perrilo.com" class="text-blue-600 hover:text-blue-800">Perrilo</a>:</strong> Professional portfolio website for concert pianist showcasing performances and media</p>
      <p><strong>SOS Alert System:</strong> Reverse-engineered expensive medical alert device network protocol using Python, created free alternative with Twilio SMS notifications</p>
    </div>
  </section>

</body>
</html>`

// Extract just the body content for preview
export const getBodyContent = (fullHTML: string): string => {
  const bodyMatch = fullHTML.match(/<body[^>]*>([\s\S]*)<\/body>/i)
  return bodyMatch ? bodyMatch[1] : fullHTML
}

// Get the full HTML with body content replaced
export const replaceBodyContent = (fullHTML: string, newBodyContent: string): string => {
  return fullHTML.replace(/<body[^>]*>[\s\S]*<\/body>/i, `<body class="max-w-3xl mx-auto p-4 bg-white text-gray-900 leading-tight">${newBodyContent}</body>`)
}

