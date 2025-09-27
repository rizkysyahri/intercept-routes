'use client'

import { useRouter } from 'next/navigation'

export default function PDFModal({ params }) {
  const router = useRouter()
  const { id } = params

  // Handle escape key and backdrop click - because we're fancy like that! 🎭
  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      router.back() // Go back to the previous page like a good citizen
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      router.back() // ESC key support because we're not savages! ⌨️
    }
  }

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
      onClick={handleBackdropClick}
      onKeyDown={handleKeyDown}
      tabIndex={-1}
    >
      {/* Modal Container - Responsive design magic! 📱💻 */}
      <div className="relative w-full h-full md:w-[90vw] md:h-[90vh] md:max-w-6xl md:max-h-[800px] bg-white dark:bg-gray-900 rounded-none md:rounded-xl shadow-2xl overflow-hidden">
        {/* Header with close button - because every good modal needs one! 🎯 */}
        <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            📄 PDF Document - ID: {id}
          </h2>
          <button
            onClick={() => router.back()}
            className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors duration-200"
            aria-label="Close modal"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* PDF Container - Don't break the PDF, it's fragile! 😅 */}
        <div className="flex-1 p-4 bg-gray-100 dark:bg-gray-800">
          <div className="w-full h-full min-h-[400px] bg-white dark:bg-gray-900 rounded-lg shadow-inner overflow-hidden">
            {/* PDF Viewer - Now displaying actual PDF! 📄 */}
            <iframe
              src="/Rizky Syahri Ramadhan-CV.pdf"
              className="w-full h-[800px] border-0 rounded-lg"
              title="PDF Document"
              // These attributes help with PDF rendering - trust me, I'm a developer! 🧑‍💻
              loading="lazy"
            />
          </div>
        </div>

        {/* Footer with helpful text - because we care! 💝 */}
        <div className="p-4 bg-gray-50 dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
          <p className="text-sm text-gray-600 dark:text-gray-400 text-center">
            💡 Tip: Click outside the modal or press ESC to close • Use your mouse wheel to zoom in the PDF
          </p>
        </div>
      </div>
    </div>
  )
}
