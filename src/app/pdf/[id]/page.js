export default function PDFPage({ params }) {
  const { id } = params

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
        {/* Header */}
        <div className="p-6 bg-gray-50 dark:bg-gray-700 border-b border-gray-200 dark:border-gray-600">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            📄 PDF Document - ID: {id}
          </h1>
          <p className="text-gray-600 dark:text-gray-300 mt-2">
            This is the full page view of the PDF. If you came here directly,
            you're missing out on the modal magic! 🪄
          </p>
        </div>

        {/* PDF Container */}
        <div className="p-6">
          <div className="w-full h-[600px] bg-white dark:bg-gray-900 rounded-lg shadow-inner overflow-hidden">
            {/* PDF Viewer - Now displaying actual PDF! 📄 */}
            <iframe
              src="//Rizky Syahri Ramadhan-CV.pdf"
              className="w-full h-full border-0 rounded-lg"
              title="PDF Document"
              loading="lazy"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 bg-gray-50 dark:bg-gray-700 border-t border-gray-200 dark:border-gray-600">
          <p className="text-sm text-gray-600 dark:text-gray-300 text-center">
            🏠 <a href="/" className="text-blue-600 dark:text-blue-400 hover:underline">
              Go back to home
            </a> to experience the modal version!
          </p>
        </div>
      </div>
    </div>
  )
}
