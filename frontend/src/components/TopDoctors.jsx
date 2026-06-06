import React, { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'

const TopDoctors = () => {
    const navigate = useNavigate()
    const { doctors } = useContext(AppContext)

    return (
        <div className='flex flex-col items-center gap-8 my-20 text-gray-800 fade-in'>
            <div className="text-center">
                <h1 className='text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent'>Our Top Doctors</h1>
                <p className='text-gray-600 mt-4 max-w-2xl text-lg'>
                    Meet our most trusted and highly-rated healthcare professionals
                </p>
            </div>
            
            <div className='w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pt-8'>
                {doctors.slice(0, 8).map((item, index) => (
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
                            <h3 className='text-xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors'>{item.name}</h3>
                            <p className='text-blue-600 font-medium mt-1'>{item.speciality}</p>
                            <div className='flex items-center justify-between mt-4'>
                                <span className='text-gray-600 text-sm'>{item.experience}</span>
                                <span className='text-lg font-bold text-purple-600'>₹{item.fees}</span>
                            </div>
                            <div className='flex items-center gap-2 mt-3'>
                                <div className="flex text-yellow-400">
                                    {"★".repeat(5)}
                                </div>
                                <span className="text-gray-500 text-sm">(4.9)</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            
            <button 
                onClick={() => { navigate('/doctors'); scrollTo(0, 0) }} 
                className='bg-gradient-to-r from-blue-500 to-purple-600 text-white px-12 py-4 rounded-full font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 mt-8'
            >
                View All Doctors
            </button>
        </div>
    )
}

export default TopDoctors