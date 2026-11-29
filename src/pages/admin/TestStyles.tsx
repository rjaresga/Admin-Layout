export default function TestStyles() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl font-bold text-blue-900 dark:text-blue-100 mb-8">
          ✨ Styles Test Page ✨
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Color Test Cards */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 border-l-4 border-blue-600">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              Blue Card
            </h2>
            <p className="text-gray-600 dark:text-gray-300">
              If you see styled cards with colors, Tailwind CSS is working! ✅
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 border-l-4 border-green-600">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              Green Card
            </h2>
            <p className="text-gray-600 dark:text-gray-300">
              This confirms all styling is applied correctly! 🎉
            </p>
          </div>
        </div>

        {/* Button Test */}
        <div className="flex gap-4 mb-8">
          <button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-md transition-all duration-300 transform hover:scale-105">
            Blue Button
          </button>
          <button className="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-lg shadow-md transition-all duration-300 transform hover:scale-105">
            Purple Button
          </button>
        </div>

        {/* Text Test */}
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg p-8 text-white">
          <h3 className="text-3xl font-bold mb-4">If you can read this...</h3>
          <p className="text-lg mb-4">
            Then Tailwind CSS is definitely working! ✨
          </p>
          <p className="text-base opacity-90">
            All styles are being applied correctly. You can now proceed to customize
            the main layout components.
          </p>
        </div>

        {/* Go Back Link */}
        <div className="mt-8 text-center">
          <a
            href="/"
            className="inline-block px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-md transition-colors duration-300"
          >
            ← Back to Main Layout
          </a>
        </div>
      </div>
    </div>
  );
}
