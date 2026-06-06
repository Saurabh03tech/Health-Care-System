import React, { useContext, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'

const RelatedDoctors = ({ speciality, docId }) => {
    const navigate = useNavigate()
    const { doctors } = useContext(AppContext)
    const [relDoc, setRelDoc] = useState([])

    useEffect(() => {
        if (doctors.length > 0 && speciality) {
            const doctorsData = doctors.filter((doc) => doc.speciality === speciality && doc._id !== docId)
            setRelDoc(doctorsData.slice(0, 4)) // Show only 4 related doctors
        }
    }, [doctors, speciality, docId])

    if (relDoc.length === 0) return null

    return (
        <div className='flex flex-col items-center gap-8 my-16'>
            <div className="text-center">
                <h2 className='text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4'>
                    Similar Doctors
                </h2>
                <p className='text-gray-600 max-w-2xl'>
                    You might also be interested in these healthcare professionals from the same speciality
                </p>
            </div>
            
            <div className='w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
                {relDoc.map((item, index) => (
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
                        </div>
                        
                        <div className='p-6'>
                            <h3 className='text-lg font-bold text-gray-800 group-hover:text-blue-600 transition-colors mb-2'>
                                {item.name}
                            </h3>
                            <p className='text-blue-600 font-medium text-sm mb-3'>{item.speciality}</p>
                            
                            <div className='flex items-center justify-between'>
                                <span className='text-gray-600 text-sm'>{item.experience}</span>
                                <span className='text-lg font-bold text-purple-600'>₹{item.fees}</span>
                            </div>
                            
                            <button className='w-full mt-4 bg-blue-50 text-blue-600 py-2 rounded-xl font-medium hover:bg-blue-100 transition-colors text-sm'>
                                View Profile
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default RelatedDoctors