import { Menu, X } from 'lucide-react'
import { useState } from 'react'

/**
 * Navbar Component
 * This component displays the top navigation bar for CampusNest application
 * It includes the logo, navigation links, and authentication buttons
 * Features: Responsive design, mobile menu toggle
 */
export default function Navbar() {
  // State to manage mobile menu visibility
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  // Function to toggle mobile menu
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  return (
    <nav className="sticky top-0 z-50 w-full bg-white shadow-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo Section - Brand name for CampusNest */}
          <div className="flex-shrink-0">
            <h1 className="text-2xl font-bold text-blue-600">CampusNest</h1>
          </div>

          {/* Desktop Navigation Links - Hidden on mobile screens */}
          <div className="hidden md:flex space-x-8 items-center">
            <a href="#" className="text-gray-700 hover:text-blue-600 transition font-medium">
              Home
            </a>
            <a href="#" className="text-gray-700 hover:text-blue-600 transition font-medium">
              Properties
            </a>
            <a href="#" className="text-gray-700 hover:text-blue-600 transition font-medium">
              About
            </a>
            <a href="#" className="text-gray-700 hover:text-blue-600 transition font-medium">
              Contact
            </a>
          </div>

          {/* Authentication Buttons - Login and Register */}
          <div className="hidden md:flex space-x-4">
            <button className="px-4 py-2 text-blue-600 border-2 border-blue-600 rounded-lg hover:bg-blue-50 transition font-semibold">
              Login
            </button>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-semibold">
              Register
            </button>
          </div>

          {/* Mobile Menu Toggle Button - Only visible on small screens */}
          <div className="md:hidden">
            <button onClick={toggleMenu} className="text-gray-700 hover:text-blue-600 focus:outline-none">
              {isMenuOpen ? (
                <X size={24} />
              ) : (
                <Menu size={24} />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu - Appears when hamburger menu is clicked */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <a href="#" className="block px-3 py-2 text-gray-700 hover:bg-blue-50 rounded-lg transition">
              Home
            </a>
            <a href="#" className="block px-3 py-2 text-gray-700 hover:bg-blue-50 rounded-lg transition">
              Properties
            </a>
            <a href="#" className="block px-3 py-2 text-gray-700 hover:bg-blue-50 rounded-lg transition">
              About
            </a>
            <a href="#" className="block px-3 py-2 text-gray-700 hover:bg-blue-50 rounded-lg transition">
              Contact
            </a>
            <button className="w-full mt-2 px-3 py-2 text-blue-600 border-2 border-blue-600 rounded-lg hover:bg-blue-50 transition font-semibold text-left">
              Login
            </button>
            <button className="w-full px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-semibold">
              Register
            </button>
          </div>
        </div>
      )}
    </nav>
  )
}
