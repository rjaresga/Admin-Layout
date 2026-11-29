import type { ReactNode } from 'react'
import { useState, useEffect, useRef } from 'react'
import Header from '../components/Header'
import Sidebar from '../components/Sidebar'
import Footer from '../components/Footer'
import GuidedTour from '../components/GuidedTour'
import { tourSteps, type TourStep } from '../components/tourSteps'

interface AdminLayoutProps {
  children: ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  const [collapsed, setCollapsed] = useState(() => {
    const saved = localStorage.getItem('sidebar-collapsed')
    return saved ? JSON.parse(saved) : false
  })
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [tourStep, setTourStep] = useState<number | null>(null)
  const [activeTourSteps, setActiveTourSteps] = useState(tourSteps)
  const [profileOpen, setProfileOpen] = useState(false)
  const tourButtonRef = useRef<HTMLButtonElement>(null)

  const goToTourStep = (index: number, steps: TourStep[] = activeTourSteps) => {
    if (index >= steps.length) {
      endTour()
      return
    }
    const step = steps[index]
    setMobileMenuOpen(step.sidebar === true)
    setProfileOpen(step.profile === true)
    setTourStep(index)
  }

  const endTour = () => {
    setTourStep(null)
    setMobileMenuOpen(false)
    setProfileOpen(false)
    tourButtonRef.current?.focus()
  }

  useEffect(() => {
    localStorage.setItem('sidebar-collapsed', JSON.stringify(collapsed))
  }, [collapsed])

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-950 overflow-hidden">
      {/* Desktop Sidebar - h-screen takes full height */}
      <Sidebar collapsed={collapsed} mobileMenuOpen={mobileMenuOpen} onMobileMenuClose={() => setMobileMenuOpen(false)} />
      
      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={() => setMobileMenuOpen(false)}
        ></div>
      )}
      
      {/* Right Side: Header + Content + Footer - Full Height Container */}
      <div className="flex flex-col flex-1 w-full h-screen">
        {/* Fixed Header - h-14 (56px) */}
        <Header 
          collapsed={collapsed}
          onCollapsedChange={setCollapsed}
          onMobileMenuToggle={() => setMobileMenuOpen(!mobileMenuOpen)}
          tourStep={tourStep === null ? null : activeTourSteps[tourStep].target}
          tourButtonRef={tourButtonRef}
          onStartTour={() => {
            const steps = tourSteps.filter((step) =>
              step.target !== 'welcome' || document.querySelector('[data-tour="welcome"]'),
            )
            setActiveTourSteps(steps)
            goToTourStep(0, steps)
          }}
          onTourAction={() => {
            if (tourStep !== null) goToTourStep(tourStep + 1)
          }}
          profileOpen={profileOpen}
          onProfileOpenChange={setProfileOpen}
        />
        
        {/* Scrollable Main Content - Flex 1 to fill remaining space */}
        <main className="flex-1 overflow-y-auto bg-gray-50 dark:bg-gray-950">
          {children}
        </main>
        
        {/* Fixed Footer - h-16 (64px) */}
        <div className="flex-shrink-0 h-16 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 shadow-lg">
          <Footer />
        </div>
        {tourStep !== null && (
          <GuidedTour
            index={tourStep}
            steps={activeTourSteps}
            onPrevious={() => goToTourStep(tourStep - 1)}
            onNext={() => goToTourStep(tourStep + 1)}
            onClose={endTour}
          />
        )}
      </div>
    </div>
  );
}
