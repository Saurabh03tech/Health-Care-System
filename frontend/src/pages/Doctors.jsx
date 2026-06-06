import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../context/AppContext'
import { useNavigate, useParams } from 'react-router-dom'

const Doctors = () => {
  const { speciality } = useParams()
  const [filterDoc, setFilterDoc] = useState([])
  const [showFilter, setShowFilter] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const navigate = useNavigate()

  const { doctors } = useContext(AppContext)

  const specialities = [
    'General physician',
    'Gynecologist', 
    'Dermatologist',
    'Pediatricians',
    'Neurologist',
    'Gastroenterologist'
  ]

  const applyFilter = () => {
    let filtered = doctors
    
    // Filter by speciality
    if (speciality && speciality !== 'all') {
      filtered = filtered.filter(doc => doc.speciality === speciality)
    }
    
    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(doc => 
        doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doc.speciality.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }
    
    setFilterDoc(filtered)
  }

  useEffect(() => {
    applyFilter()
  }, [doctors, speciality, searchTerm])

  return (
    <div className='min-h-screen py-8 fade-in'>
      {/* Header Section */}
      <div className='text-center mb-12'>
        <h1 className='text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4'>
          Find Your Doctor
        </h1>
        <p className='text-gray-600 text-lg max-w-2xl mx-auto'>
          Browse through our network of certified healthcare professionals and find the perfect match for your needs
        </p>
      </div>

      {/* Search Bar */}
      <div className='max-w-2xl mx-auto mb-8'>
        <div className='relative'>
          <input
            type='text'
            placeholder='Search doctors by name or speciality...'
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className='w-full px-6 py-4 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-lg transition-all'
          />
          <svg className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>

      <div className='flex flex-col lg:flex-row gap-8'>
        {/* Filters Sidebar */}
        <div className='lg:w-1/4'>
          <div className='bg-white rounded-2xl shadow-lg border border-gray-100 p-6 sticky top-24'>
            <div className='flex items-center justify-between mb-6'>
              <h3 className='text-lg font-semibold text-gray-800'>Filters</h3>
              <button 
                onClick={() => setShowFilter(!showFilter)} 
                className='lg:hidden text-blue-600 hover:text-blue-700'
              >
                {showFilter ? 'Hide' : 'Show'}
              </button>
            </div>
            
            <div className={`space-y-3 ${showFilter ? 'block' : 'hidden lg:block'}`}>
              <p className='font-medium text-gray-700 mb-3'>Specialities</p>
              <button
                onClick={() => navigate('/doctors')}
                className={`w-full text-left px-4 py-3 rounded-xl transition-all ${
                  !speciality 
                    ? 'bg-blue-50 text-blue-600 border border-blue-200' 
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                All Specialities
              </button>
              
              {specialities.map((spec) => (
                <button
                  key={spec}
                  onClick={() => speciality === spec ? navigate('/doctors') : navigate(`/doctors/${spec}`)}
                  className={`w-full text-left px-4 py-3 rounded-xl transition-all ${
                    speciality === spec
                      ? 'bg-blue-50 text-blue-600 border border-blue-200' 
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {spec}
                </button>
              ))}
            </div>

            {/* Stats */}
            <div className='mt-8 pt-6 border-t border-gray-200'>
              <div className='space-y-3'>
                <div className='flex justify-between text-sm'>
                  <span className='text-gray-600'>Total Doctors</span>
                  <span className='font-semibold text-blue-600'>{doctors.length}</span>
                </div>
                <div className='flex justify-between text-sm'>
                  <span className='text-gray-600'>Available Now</span>
                  <span className='font-semibold text-green-600'>
                    {doctors.filter(doc => doc.available).length}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Doctors Grid */}
        <div className='lg:w-3/4'>
          <div className='flex items-center justify-between mb-6'>
            <h2 className='text-2xl font-bold text-gray-800'>
              {speciality ? `${speciality} Specialists` : 'All Doctors'}
              <span className='text-blue-600 ml-2'>({filterDoc.length})</span>
            </h2>
          </div>

          {filterDoc.length === 0 ? (
            <div className='text-center py-16'>
              <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className='text-gray-600 text-lg'>No doctors found matching your criteria</p>
              <button 
                onClick={() => { setSearchTerm(''); navigate('/doctors') }}
                className='mt-4 text-blue-600 hover:text-blue-700 font-medium'
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6'>
              {filterDoc.map((item, index) => (
                <div 
                  onClick={() => { navigate(`/appointment/${item._id}`); scrollTo(0, 0) }} 
                  className='bg-white rounded-2xl overflow-hidden cursor-pointer hover-lift shadow-lg border border-gray-100 group'
                  key={index}
                >
                  <div className='relative overflow-hidden'>
                    <img 
                      className='w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500' 
                      src={item.image} 
                      alt={item.name} 
                    />
                    <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-medium ${
                      item.available 
                        ? 'bg-green-100 text-green-800 border border-green-200' 
                        : 'bg-gray-100 text-gray-600 border border-gray-200'
                    }`}>
                      {item.available ? 'Available' : "Not Available"}
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  
                  <div className='p-6'>
                    <h3 className='text-xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors mb-2'>
                      {item.name}
                    </h3>
                    <p className='text-blue-600 font-medium mb-3'>{item.speciality}</p>
                    
                    <div className='flex items-center gap-2 text-sm text-gray-600 mb-3'>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {item.experience}
                    </div>
                    
                    <div className='flex items-center justify-between'>
                      <div className='flex items-center gap-1'>
                        <div className="flex text-yellow-400">
                          {"★".repeat(5)}
                        </div>
                        <span className="text-gray-500 text-sm">(4.9)</span>
                      </div>
                      <span className='text-lg font-bold text-purple-600'>₹{item.fees}</span>
                    </div>
                    
                    <button className='w-full mt-4 bg-blue-50 text-blue-600 py-2 rounded-xl font-medium hover:bg-blue-100 transition-colors'>
                      Book Appointment
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Doctors