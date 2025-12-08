'use client'

interface ResumePreviewProps {
  htmlContent: string
  className?: string
  jobSummary?: string
}

export default function ResumePreview({ htmlContent, className = '', jobSummary }: ResumePreviewProps) {
  return (
    <div className={`bg-white rounded-lg shadow-lg overflow-hidden ${className}`}>
      <div className="bg-gray-100 px-4 py-2 border-b border-gray-200">
        <h3 className="font-semibold text-gray-700">Resume Preview</h3>
      </div>

      {/* Job Summary */}
      {jobSummary && (
        <div className="bg-green-50 border-b border-green-200 px-4 py-3">
          <div className="flex items-start gap-2">
            <svg className="w-5 h-5 text-green-600 mt-0.5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <div className="flex-1">
              <h4 className="font-medium text-green-900 text-sm mb-1">Job Requirements</h4>
              <p className="text-sm text-green-800 leading-relaxed">{jobSummary}</p>
            </div>
          </div>
        </div>
      )}

      <div
        className="p-8 overflow-auto max-h-[800px] text-gray-900"
        dangerouslySetInnerHTML={{ __html: htmlContent }}
      />
    </div>
  )
}

