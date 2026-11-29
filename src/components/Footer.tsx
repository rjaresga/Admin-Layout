import { Heart, Share2, MessageSquare, Users, Mail } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <div data-tour="footer" className="w-full h-full px-3 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-4 py-3 sm:py-0">
      {/* Left Section - Copyright */}
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
        <div className="text-xs font-medium text-gray-600 dark:text-gray-400">
          © {currentYear} Your Company
        </div>
        <div className="hidden sm:flex items-center gap-4 text-xs text-gray-500 dark:text-gray-500">
          <a href="#" className="hover:text-gray-900 dark:hover:text-gray-300 transition-colors">Privacy</a>
          <span>•</span>
          <a href="#" className="hover:text-gray-900 dark:hover:text-gray-300 transition-colors">Terms</a>
          <span>•</span>
          <a href="#" className="hover:text-gray-900 dark:hover:text-gray-300 transition-colors">Contact</a>
        </div>
      </div>

      {/* Right Section - Social & Credit */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
        {/* Social Links */}
        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href="#"
            className="p-1 rounded-lg text-gray-500 dark:text-gray-500 hover:text-gray-900 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200"
            title="GitHub"
          >
            <Share2 className="h-4 w-4" />
          </a>
          <a
            href="#"
            className="p-1 rounded-lg text-gray-500 dark:text-gray-500 hover:text-gray-900 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200"
            title="Twitter"
          >
            <MessageSquare className="h-4 w-4" />
          </a>
          <a
            href="#"
            className="p-1 rounded-lg text-gray-500 dark:text-gray-500 hover:text-gray-900 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200"
            title="LinkedIn"
          >
            <Users className="h-4 w-4" />
          </a>
          <a
            href="#"
            className="p-1 rounded-lg text-gray-500 dark:text-gray-500 hover:text-gray-900 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200"
            title="Email"
          >
            <Mail className="h-4 w-4" />
          </a>
        </div>

        {/* Divider */}
        <div className="hidden sm:block w-px h-5 bg-gray-200 dark:bg-gray-700"></div>

        {/* Made with Love */}
        <div className="flex items-center gap-1 text-xs font-medium text-gray-600 dark:text-gray-400 whitespace-nowrap">
          Made with
          <Heart className="h-3.5 w-3.5 text-red-500 fill-red-500 animate-pulse" />
          by RJ
        </div>
      </div>
    </div>
  );
}
