/**
 * Footer Component
 * This component displays the footer section of CampusNest application
 * It includes company information, quick links, and copyright details
 * Features: Responsive layout, organized sections
 */
export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Footer Content Grid - Organized in columns for different sections */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Company Info Column */}
          <div>
            <h3 className="text-xl font-bold text-blue-400 mb-4">CampusNest</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Connect students with PG/Hostel owners directly. No brokers, just authentic accommodation solutions.
            </p>
          </div>

          {/* Quick Links Column - Navigation shortcuts */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="#" className="hover:text-blue-400 transition">
                  Home
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition">
                  Browse Properties
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition">
                  Post Property
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition">
                  Help Center
                </a>
              </li>
            </ul>
          </div>

          {/* For Students Column */}
          <div>
            <h4 className="text-lg font-semibold mb-4">For Students</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="#" className="hover:text-blue-400 transition">
                  Search Properties
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition">
                  View Reviews
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition">
                  Contact Owners
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition">
                  Safety Tips
                </a>
              </li>
            </ul>
          </div>

          {/* For Owners Column */}
          <div>
            <h4 className="text-lg font-semibold mb-4">For Owners</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="#" className="hover:text-blue-400 transition">
                  List Property
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition">
                  Manage Listings
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition">
                  Support
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider Line */}
        <div className="border-t border-gray-700 pt-8">
          {/* Copyright and Legal Links */}
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              &copy; 2024 CampusNest. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0 text-gray-400 text-sm">
              <a href="#" className="hover:text-blue-400 transition">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-blue-400 transition">
                Terms of Service
              </a>
              <a href="#" className="hover:text-blue-400 transition">
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
