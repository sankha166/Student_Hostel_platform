import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'

/**
 * Main App Component
 * This is the root component that orchestrates the entire application structure
 * Layout: Navbar (sticky) -> Main Content -> Footer
 * All pages will be rendered between Navbar and Footer using routing (to be added later)
 */
function App() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navbar - Fixed at top of page, contains navigation and user auth buttons */}
      <Navbar />

      {/* Main Content - Flexible grow to push footer to bottom */}
      <div className="flex-1">
        <Home />
      </div>

      {/* Footer - Sticky at bottom, contains company info and links */}
      <Footer />
    </div>
  )
}

export default App 