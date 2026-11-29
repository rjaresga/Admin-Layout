import { LayoutDashboard, FolderOpen, BarChart3, FileText, Settings, LogOut } from 'lucide-react'

interface SidebarProps {
  collapsed: boolean;
  mobileMenuOpen: boolean;
  onMobileMenuClose: () => void;
}

export default function Sidebar({ collapsed, mobileMenuOpen, onMobileMenuClose }: SidebarProps) {
  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard, href: '#', active: true },
    { name: 'Projects', icon: FolderOpen, href: '#', active: false },
    { name: 'Analytics', icon: BarChart3, href: '#', active: false },
    { name: 'Reports', icon: FileText, href: '#', active: false },
    { name: 'Settings', icon: Settings, href: '#', active: false },
  ];

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={`hidden md:flex flex-col bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 h-screen transition-all duration-300 ease-in-out flex-shrink-0 ${
          collapsed ? 'w-20' : 'w-64'
        }`}
      >
        {/* Logo & App Name Section */}
        <div className="flex items-center px-4 py-3 flex-shrink-0 h-auto">
          <div className="flex items-center gap-2 w-full min-w-0">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center flex-shrink-0 shadow-sm">
              <span className="text-white font-bold text-sm">L</span>
            </div>
            <div
              className={`overflow-hidden transition-all duration-300 ease-in-out ${
                collapsed ? 'w-0 opacity-0' : 'w-auto opacity-100'
              }`}
            >
              <div className="min-w-0 flex-1">
                <h1 className="text-xs font-bold text-gray-900 dark:text-white truncate">Your App</h1>
                <p className="text-xs text-gray-400 dark:text-gray-500 truncate font-medium leading-none">Admin</p>
              </div>
            </div>
          </div>
        </div>

        {/* Menu */}
        <nav className="flex-1 overflow-y-auto px-3 py-6 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon
            return (
              <a
                key={item.name}
                href={item.href}
                data-tour={item.name === 'Dashboard' ? 'nav-dashboard' : undefined}
                className={`group flex items-center justify-start gap-3 px-3 py-3 rounded-lg transition-all duration-300 relative overflow-hidden ${
                  item.active
                    ? 'bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 shadow-sm'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800/50'
                }`}
                title={collapsed ? item.name : ''}
              >
                {/* Active indicator line */}
                {item.active && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-blue-600 dark:bg-blue-400 rounded-r-lg"></div>
                )}
                
                <Icon className={`h-5 w-5 flex-shrink-0 transition-all duration-300 ${item.active ? 'scale-110' : 'group-hover:scale-110'}`} />
                
                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out whitespace-nowrap ${
                    collapsed ? 'w-0 opacity-0 -ml-3' : 'w-auto opacity-100 ml-0'
                  }`}
                >
                  <span className={`text-sm font-medium transition-all duration-200 ${item.active ? 'font-semibold' : ''}`}>
                    {item.name}
                  </span>
                </div>
              </a>
            )
          })}
        </nav>

        {/* Footer - Logout Button */}
        <div className="px-4 py-3 flex-shrink-0 h-auto">
          <button 
            className={`group w-full flex items-center gap-2 px-3 py-1.5 rounded-lg text-gray-600 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/20 transition-all duration-300 overflow-hidden text-xs font-medium`}
            title={collapsed ? 'Logout' : ''}
          >
            <LogOut className="h-4 w-4 flex-shrink-0 transition-transform duration-200 group-hover:scale-110" />
            <div
              className={`overflow-hidden transition-all duration-300 ease-in-out whitespace-nowrap ${
                collapsed ? 'w-0 opacity-0 -ml-3' : 'w-auto opacity-100 ml-0'
              }`}
            >
              <span>Logout</span>
            </div>
          </button>
        </div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 h-screen transition-transform duration-300 ease-in-out md:hidden transform ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Logo & App Name Section */}
        <div className="flex items-center px-4 py-3 flex-shrink-0 h-auto">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center flex-shrink-0 shadow-sm">
              <span className="text-white font-bold text-sm">L</span>
            </div>
            <div className="min-w-0">
              <h1 className="text-xs font-bold text-gray-900 dark:text-white truncate">Your App</h1>
              <p className="text-xs text-gray-400 dark:text-gray-500 truncate font-medium leading-none">Admin</p>
            </div>
          </div>
        </div>

        {/* Menu */}
        <nav className="flex-1 overflow-y-auto px-3 py-6 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon
            return (
              <a
                key={item.name}
                href={item.href}
                data-tour={item.name === 'Dashboard' ? 'nav-dashboard' : undefined}
                onClick={() => onMobileMenuClose()}
                className={`group flex items-center gap-3 px-3 py-3 rounded-lg transition-all duration-300 relative overflow-hidden ${
                  item.active
                    ? 'bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 shadow-sm'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800/50'
                }`}
              >
                {item.active && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-blue-600 dark:bg-blue-400 rounded-r-lg"></div>
                )}
                <Icon className={`h-5 w-5 flex-shrink-0 transition-all duration-300 ${item.active ? 'scale-110' : 'group-hover:scale-110'}`} />
                <span className="text-sm font-medium">{item.name}</span>
              </a>
            )
          })}
        </nav>

        {/* Footer - Logout Button */}
        <div className="px-4 py-3 flex-shrink-0 h-auto">
          <button 
            className="group w-full flex items-center gap-2 px-3 py-1.5 rounded-lg text-gray-600 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/20 transition-all duration-300 text-xs font-medium"
          >
            <LogOut className="h-4 w-4 flex-shrink-0 transition-transform duration-200 group-hover:scale-110" />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}
