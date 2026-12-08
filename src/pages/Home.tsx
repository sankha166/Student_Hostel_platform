import { MapPin, Wifi, DollarSign, Users, Filter, Search } from 'lucide-react'
import { useState } from 'react'

/**
 * Home Page Component
 * This is the main landing page for CampusNest
 * Features: Property listings, search/filter functionality, hero section
 */
export default function Home() {
  // State for search input - stores the city search query
  const [searchCity, setSearchCity] = useState('')

  // State for filter options - stores active filters
  const [selectedFilter, setSelectedFilter] = useState('all')

  /**
   * Mock property data - In production, this will come from backend API
   * Each property contains rental information, location, facilities, and owner details
   */
  const mockProperties = [
    {
      id: 1,
      name: 'Cozy PG Near Campus',
      city: 'Mumbai',
      rent: 5000,
      location: 'Andheri West',
      image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=500&h=300&fit=crop',
      facilities: ['WiFi', 'AC', 'Food'],
      owner: 'Rajesh Kumar',
      rating: 4.5,
    },
    {
      id: 2,
      name: 'Modern Hostel with Gym',
      city: 'Bangalore',
      rent: 6000,
      location: 'Indiranagar',
      image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=500&h=300&fit=crop',
      facilities: ['WiFi', 'Gym', 'Food'],
      owner: 'Priya Singh',
      rating: 4.8,
    },
    {
      id: 3,
      name: 'Premium Shared Accommodation',
      city: 'Delhi',
      rent: 7000,
      location: 'South Delhi',
      image: 'https://images.unsplash.com/photo-1567521464027-f127ff144326?w=500&h=300&fit=crop',
      facilities: ['WiFi', 'AC', 'Gym', 'Food'],
      owner: 'Vikram Patel',
      rating: 4.6,
    },
    {
      id: 4,
      name: 'Budget-Friendly PG',
      city: 'Pune',
      rent: 4000,
      location: 'Hinjewadi',
      image: 'https://images.unsplash.com/photo-1648828043523-c8ac28c4c77b?w=500&h=300&fit=crop',
      facilities: ['WiFi', 'Food'],
      owner: 'Amit Desai',
      rating: 4.3,
    },
    {
      id: 5,
      name: 'Luxury Student Housing',
      city: 'Hyderabad',
      rent: 8000,
      location: 'Hitech City',
      image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500&h=300&fit=crop',
      facilities: ['WiFi', 'AC', 'Gym', 'Food', 'Study Room'],
      owner: 'Neha Reddy',
      rating: 4.9,
    },
    {
      id: 6,
      name: 'Shared Flat with Common Area',
      city: 'Kolkata',
      rent: 4500,
      location: 'Salt Lake',
      image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=500&h=300&fit=crop',
      facilities: ['WiFi', 'AC'],
      owner: 'Rohan Chatterjee',
      rating: 4.4,
    },
  ]

  /**
   * Filter properties based on search city input
   * Converts both search input and property city to lowercase for case-insensitive comparison
   */
  const filteredProperties = mockProperties.filter((property) => {
    const matchesCity = searchCity === '' || property.city.toLowerCase().includes(searchCity.toLowerCase())
    const matchesFilter = selectedFilter === 'all' || selectedFilter === property.city

    return matchesCity && matchesFilter
  })

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero Section - Eye-catching banner with value proposition */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Find Your Perfect Student Accommodation
          </h1>
          <p className="text-xl text-blue-100 mb-8">
            Connect directly with property owners. No brokers, no hidden fees.
          </p>

          {/* Search Bar - Main feature for students to find properties */}
          <div className="flex flex-col md:flex-row gap-3 max-w-2xl mx-auto">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search by city (e.g., Mumbai, Bangalore)"
                value={searchCity}
                onChange={(e) => setSearchCity(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>
            <button className="px-8 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition font-semibold">
              Search
            </button>
          </div>
        </div>
      </section>

      {/* Properties Section - Displays all available accommodations */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        {/* Section Title */}
        <h2 className="text-3xl font-bold text-gray-900 mb-8">
          Available Accommodations
        </h2>

        {/* Filter Controls - Quick filters by city */}
        <div className="flex flex-wrap gap-3 mb-8 items-center">
          <Filter size={20} className="text-gray-600" />
          <button
            onClick={() => setSelectedFilter('all')}
            className={`px-4 py-2 rounded-lg font-semibold transition ${
              selectedFilter === 'all'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 border-2 border-gray-300 hover:border-blue-600'
            }`}
          >
            All Cities
          </button>
          {['Mumbai', 'Bangalore', 'Delhi', 'Pune', 'Hyderabad', 'Kolkata'].map((city) => (
            <button
              key={city}
              onClick={() => setSelectedFilter(city)}
              className={`px-4 py-2 rounded-lg font-semibold transition ${
                selectedFilter === city
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 border-2 border-gray-300 hover:border-blue-600'
              }`}
            >
              {city}
            </button>
          ))}
        </div>

        {/* Properties Grid - Shows properties in responsive columns */}
        {filteredProperties.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProperties.map((property) => (
              <div
                key={property.id}
                className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition cursor-pointer"
              >
                {/* Property Image */}
                <img
                  src={property.image}
                  alt={property.name}
                  className="w-full h-48 object-cover"
                />

                {/* Property Details Card */}
                <div className="p-4">
                  {/* Property Name and Rating */}
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{property.name}</h3>
                  <div className="flex items-center mb-3">
                    <span className="text-yellow-500 font-semibold">★</span>
                    <span className="text-gray-700 text-sm ml-1">{property.rating} ratings</span>
                  </div>

                  {/* Location Information */}
                  <div className="flex items-center text-gray-600 mb-2">
                    <MapPin size={16} className="mr-2" />
                    <span className="text-sm">{property.location}, {property.city}</span>
                  </div>

                  {/* Rental Price - Key information for students */}
                  <div className="flex items-center text-gray-900 font-bold text-lg mb-3">
                    <DollarSign size={16} className="mr-1" />
                    <span>{property.rent} / month</span>
                  </div>

                  {/* Facilities List - Shows available amenities */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {property.facilities.map((facility, index) => (
                      <span
                        key={index}
                        className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs font-semibold"
                      >
                        {facility}
                      </span>
                    ))}
                  </div>

                  {/* Owner Information - Contact details */}
                  <div className="flex items-center justify-between border-t pt-3">
                    <div className="flex items-center">
                      <Users size={16} className="text-gray-600 mr-2" />
                      <span className="text-gray-700 text-sm font-medium">{property.owner}</span>
                    </div>
                    <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition font-semibold">
                      Contact
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Empty State Message - Shows when no properties match search/filters */
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">
              No properties found in {searchCity || 'selected'} {searchCity && 'city'}. Try a different search!
            </p>
          </div>
        )}
      </section>

      {/* Call to Action Section - Encourages property owners to list */}
      <section className="bg-blue-50 py-12 px-4 mt-12">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Are you a Property Owner?
          </h2>
          <p className="text-gray-600 text-lg mb-6">
            List your properties for free and connect with verified student tenants.
          </p>
          <button className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-semibold text-lg">
            Start Listing Today
          </button>
        </div>
      </section>
    </main>
  )
}
