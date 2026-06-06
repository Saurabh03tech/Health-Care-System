import React from 'react'
import { specialityData } from '../assets/assets'
import { Link } from 'react-router-dom'

const SpecialityMenu = () => {
    return (
        <div id='speciality' className='flex flex-col items-center gap-8 py-20 text-gray-800 fade-in'>
            <div className="text-center">
                <h1 className='text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent'>Find by Speciality</h1>
                <p className='text-gray-600 mt-4 max-w-2xl text-lg'>
                    Browse through our extensive network of specialized healthcare professionals and find the perfect match for your needs.
                </p>
            </div>
            
            <div className='flex justify-center gap-6 pt-8 w-full overflow-x-auto pb-4 px-4'>
                {specialityData.map((item, index) => (
                    <Link 
                        to={`/doctors/${item.speciality}`} 
                        onClick={() => scrollTo(0, 0)} 
                        className='flex flex-col items-center text-center cursor-pointer flex-shrink-0 group hover-lift' 
                        key={index}
                    >
                        <div className='w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl flex items-center justify-center mb-4 group-hover:from-blue-200 group-hover:to-purple-200 transition-all duration-300 shadow-lg group-hover:shadow-xl'>
                            <img className='w-10 h-10 sm:w-12 sm:h-12 group-hover:scale-110 transition-transform duration-300' src={item.image} alt={item.speciality} />
                        </div>
                        <p className='text-sm font-medium text-gray-700 group-hover:text-blue-600 transition-colors'>{item.speciality}</p>
                        <div className='w-0 group-hover:w-8 h-0.5 bg-blue-500 mt-2 transition-all duration-300'></div>
                    </Link>
                ))}
            </div>
            
            {/* Stats Section */}
            <div className='grid grid-cols-2 md:grid-cols-4 gap-8 mt-12 w-full max-w-4xl'>
                <div className='text-center p-6 bg-white rounded-2xl shadow-lg hover-lift'>
                    <p className='text-3xl font-bold text-blue-600'>150+</p>
                    <p className='text-gray-600 mt-2'>Expert Doctors</p>
                </div>
                <div className='text-center p-6 bg-white rounded-2xl shadow-lg hover-lift'>
                    <p className='text-3xl font-bold text-purple-600'>1000+</p>
                    <p className='text-gray-600 mt-2'>Happy Patients</p>
                </div>
                <div className='text-center p-6 bg-white rounded-2xl shadow-lg hover-lift'>
                    <p className='text-3xl font-bold text-green-600'>24/7</p>
                    <p className='text-gray-600 mt-2'>Available</p>
                </div>
                <div className='text-center p-6 bg-white rounded-2xl shadow-lg hover-lift'>
                    <p className='text-3xl font-bold text-orange-600'>78%</p>
                    <p className='text-gray-600 mt-2'>Success Rate</p>
                </div>
            </div>
        </div>
    )
}

export default SpecialityMenu