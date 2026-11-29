import { useState } from 'react'
import AdminLayout from '../../layouts/AdminLayout'
import Breadcrumb from '../../components/Breadcrumb'
import TestStyles from './TestStyles'
import { Sparkles, Zap, Smartphone } from 'lucide-react'

export default function Dashboard() {
  const [showTest, setShowTest] = useState(false)

  if (showTest) {
    return <TestStyles />
  }

  return (
    <AdminLayout>
      <div className="p-6 space-y-6">
        <div>
          <Breadcrumb
            items={[
              { label: 'Dashboard', href: '#' },
              { label: 'Projects', href: '#' },
              { label: 'Current Project' },
            ]}
          />
        </div>

        <div className="w-full">
          <div className="mb-6">
            <h1 data-tour="welcome" className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
              Welcome to Your Dashboard
            </h1>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Modern, responsive layout template built with React, Vite, and Tailwind CSS
            </p>
          </div>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            {[
              {
                icon: Sparkles,
                title: 'Modern Design',
                description: 'Beautiful UI with Tailwind CSS, dark mode, and latest design patterns',
              },
              {
                icon: Smartphone,
                title: 'Fully Responsive',
                description: 'Works perfectly on mobile, tablet, desktop with adaptive layouts',
              },
              {
                icon: Zap,
                title: 'Lightning Fast',
                description: 'Built with Vite for blazing-fast development and optimized builds',
              },
            ].map((feature, idx) => {
              const Icon = feature.icon
              return (
                <div
                  key={idx}
                  className="bg-white dark:bg-gray-900 rounded-lg p-4 shadow-sm hover:shadow-md border border-gray-200 dark:border-gray-800 transition-all duration-300 hover:border-blue-200 dark:hover:border-blue-800"
                >
                  <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg w-fit mb-3">
                    <Icon className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-1">
                    {feature.title}
                  </h3>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    {feature.description}
                  </p>
                </div>
              )
            })}
          </div>

          {/* Getting Started Section */}
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6 mb-6">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
              Getting Started
            </h2>
            <p className="text-sm text-gray-700 dark:text-gray-300 mb-4">
              This template is ready for Laravel + Inertia.js projects. Here's how to customize it:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {[
                '✓ Update logo in Header component',
                '✓ Customize sidebar menu items',
                '✓ Modify colors in tailwind.config.js',
                '✓ Adjust footer information',
                '✓ Add new pages and components',
                '✓ Deploy to Vercel, GitHub Pages, or Netlify',
              ].map((item, idx) => (
                <div key={idx} className="text-xs text-gray-700 dark:text-gray-300">
                  {item}
                </div>
              ))}
            </div>
          </div>

          {/* Debug Section */}
          <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg p-4">
            <h3 className="text-base font-bold text-amber-900 dark:text-amber-200 mb-2">
              🧪 Testing Tailwind CSS
            </h3>
            <p className="text-xs text-amber-800 dark:text-amber-300 mb-3">
              If you don't see colors and styling, click the button below to test:
            </p>
            <button
              onClick={() => setShowTest(true)}
              className="px-4 py-1.5 text-sm bg-amber-600 hover:bg-amber-700 dark:bg-amber-700 dark:hover:bg-amber-600 text-white font-semibold rounded transition-colors"
            >
              Test Tailwind CSS →
            </button>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}