import { ChevronDown, User, Settings, HelpCircle, LogOut } from 'lucide-react'

interface UserMenuProps {
  isOpen: boolean
  onOpenChange: (open: boolean) => void
  tourActive: boolean
  onTourClick: () => void
}

export default function UserMenu({ isOpen, onOpenChange, tourActive, onTourClick }: UserMenuProps) {
  const user = {
    name: 'John Doe',
    email: 'john@example.com',
    avatar: 'JD',
  }

  return (
    <div className="relative">
      {/* User Avatar Button */}
      <button
        onClick={() => {
          onOpenChange(!isOpen)
          if (tourActive) onTourClick()
        }}
        data-tour="profile"
        aria-expanded={isOpen}
        aria-describedby={tourActive ? 'tour-description' : undefined}
        className="flex items-center justify-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors group"
      >
        <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white text-xs font-semibold group-hover:shadow-md transition-shadow flex-shrink-0">
          {user.avatar}
        </div>
        <div className="hidden sm:flex flex-col text-left min-w-0">
          <div className="text-sm font-medium text-gray-900 dark:text-white truncate">
            {user.name}
          </div>
          <div className="text-xs text-gray-500 dark:text-gray-400 truncate">
            {user.email}
          </div>
        </div>
        <ChevronDown className="h-4 w-4 text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-300 transition-colors hidden sm:block flex-shrink-0" />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 z-50 overflow-hidden">
          {/* User Info */}
          <div data-tour="profile-info" className="px-4 py-3 bg-gray-50 dark:bg-gray-900/50">
            <div className="text-sm font-semibold text-gray-900 dark:text-white">
              {user.name}
            </div>
            <div className="text-xs text-gray-500 dark:text-gray-400 truncate">
              {user.email}
            </div>
          </div>

          {/* Menu Items */}
          <nav className="p-1 space-y-1">
            <a
              href="#"
              className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              <User className="h-4 w-4 flex-shrink-0" />
              Profile
            </a>
            <a
              href="#"
              className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              <Settings className="h-4 w-4 flex-shrink-0" />
              Settings
            </a>
            <a
              href="#"
              className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              <HelpCircle className="h-4 w-4 flex-shrink-0" />
              Help & Support
            </a>
          </nav>

          {/* Logout */}
          <div className="p-1">
            <button
              onClick={() => onOpenChange(false)}
              className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-600 dark:text-red-400 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
            >
              <LogOut className="h-4 w-4 flex-shrink-0" />
              Logout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
