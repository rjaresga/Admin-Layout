export interface TourStep {
  target: string
  title: string
  description: string
  mobileTitle?: string
  mobileDescription?: string
  interactive?: boolean
  sidebar?: boolean
  profile?: boolean
}

export const tourSteps: TourStep[] = [
  {
    target: 'sidebar', title: 'Collapse the sidebar',
    description: 'Select this button to collapse or expand the sidebar. Your preference is saved in this browser.',
    mobileTitle: 'Open the navigation',
    mobileDescription: 'Select the menu button to open the sidebar on smaller screens.',
    interactive: true,
  },
  {
    target: 'nav-dashboard', title: 'Make the sidebar yours',
    description: 'Replace the sample logo, app name, and menu items with your own. Connect the links and logout button to your system.',
    sidebar: true,
  },
  {
    target: 'search', title: 'Customize the header',
    description: 'Adapt the header to your system. Connect the sample search and notification controls, or replace them with what you need.',
    mobileDescription: 'Adapt the header to your system. This button opens the sample search field; connect search and other controls to your own functionality.',
  },
  { target: 'theme', title: 'Choose your theme', description: 'Select this button to switch between light and dark mode. Your preference is saved in this browser.', interactive: true },
  { target: 'profile', title: 'Open the profile menu', description: 'Select the avatar to see the sample account menu.', interactive: true },
  { target: 'profile-info', title: 'Customize the profile', description: 'Replace the sample user details with real account data, and connect the menu links and logout to your system.', profile: true },
  { target: 'welcome', title: 'Build your own pages', description: 'This dashboard is only an example. Replace its content and breadcrumbs with the pages and information your system needs.' },
  {
    target: 'footer', title: 'Customize the footer',
    description: 'Update the company name, links, social icons, and credit to match your system. Connect or remove any placeholder links.',
  },
]
