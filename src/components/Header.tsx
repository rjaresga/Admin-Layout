import { Bell, Search, Menu, ChevronLeft, ChevronRight, CircleHelp } from 'lucide-react'
import { useState, type RefObject } from 'react'
import DarkModeToggle from './DarkModeToggle'
import UserMenu from './UserMenu'

interface HeaderProps {
  collapsed: boolean;
  onCollapsedChange: (collapsed: boolean) => void;
  onMobileMenuToggle: () => void;
  tourStep: string | null;
  tourButtonRef: RefObject<HTMLButtonElement | null>;
  onStartTour: () => void;
  onTourAction: () => void;
  profileOpen: boolean;
  onProfileOpenChange: (open: boolean) => void;
}

export default function Header({ collapsed, onCollapsedChange, onMobileMenuToggle, tourStep, tourButtonRef, onStartTour, onTourAction, profileOpen, onProfileOpenChange }: HeaderProps) {
  const [showMobileSearch, setShowMobileSearch] = useState(false)

  return (
    <header className="sticky top-0 z-40 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 h-14 flex items-center shadow-sm px-3 sm:px-6 lg:px-8 flex-shrink-0 relative">
      {/* Collapse Button - Overlapping Sidebar Edge */}
      <button
        onClick={() => {
          onCollapsedChange(!collapsed)
          if (tourStep === 'sidebar') onTourAction()
        }}
        data-tour="sidebar"
        aria-describedby={tourStep === 'sidebar' ? 'tour-description' : undefined}
        className="hidden md:flex p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400 transition-all flex-shrink-0 absolute -left-3 top-1/2 transform -translate-y-1/2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 z-50"
        title={collapsed ? 'Expand' : 'Collapse'}
      >
        {collapsed ? (
          <ChevronRight className="h-5 w-5" />
        ) : (
          <ChevronLeft className="h-5 w-5" />
        )}
      </button>

      {/* Mobile Menu Button */}
      <button
        onClick={() => {
          onMobileMenuToggle()
          if (tourStep === 'sidebar') onTourAction()
        }}
        data-tour="sidebar"
        aria-describedby={tourStep === 'sidebar' ? 'tour-description' : undefined}
        className="md:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400 transition-colors flex-shrink-0"
        title="Menu"
      >
        <Menu className="h-5 w-5" />
      </button>

      {/* Left Section - Search */}
      <div className="flex items-center gap-2 sm:gap-3 flex-1 min-w-0 md:ml-0 ml-2">
        <div className="hidden md:block flex-1 max-w-2xl">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search..."
              data-tour="search"
              className="w-full pl-10 pr-4 py-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition-all"
            />
          </div>
        </div>

        {/* Mobile Search Button */}
        <button
          onClick={() => setShowMobileSearch(!showMobileSearch)}
          className="md:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400 transition-colors flex-shrink-0"
          title="Search"
          data-tour="search"
        >
          <Search className="h-5 w-5" />
        </button>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-2 sm:gap-3 ml-auto flex-shrink-0">
        <button
          ref={tourButtonRef}
          onClick={onStartTour}
          className="p-2 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors flex items-center gap-2"
          aria-label="Start guided tour"
          title="Start guided tour"
        >
          <CircleHelp className="h-5 w-5" />
          <span className="hidden lg:inline text-sm font-medium">Take a tour</span>
        </button>
        {/* Notifications */}
        <button aria-label="Notifications" className="hidden sm:flex p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400 relative transition-colors flex-shrink-0">
          <Bell className="h-5 w-5" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>

        {/* Dark Mode Toggle */}
        <DarkModeToggle
          tourActive={tourStep === 'theme'}
          onTourClick={onTourAction}
        />

        {/* User Menu */}
        <UserMenu
          isOpen={profileOpen}
          onOpenChange={onProfileOpenChange}
          tourActive={tourStep === 'profile'}
          onTourClick={onTourAction}
        />
      </div>

      {/* Mobile Search Bar */}
      {showMobileSearch && (
        <div className="absolute top-14 left-0 right-0 md:hidden bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 px-3 py-2">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search..."
              className="w-full pl-10 pr-4 py-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition-all"
              autoFocus
            />
          </div>
        </div>
      )}
    </header>
  )
}
