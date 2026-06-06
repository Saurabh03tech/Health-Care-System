import React from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'

const Banner = () => {
    const navigate = useNavigate()

    return (
        <div className='relative bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-700 rounded-3xl px-8 sm:px-12 md:px-16 py-12 my-20 overflow-hidden shadow-2xl'>
            
            {/* Animated Background */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute -top-24 -right-24 w-48 h-48 bg-white/10 rounded-full animate-pulse"></div>
                <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-white/10 rounded-full animate-pulse delay-1000"></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-white/5 rounded-full animate-pulse delay-500"></div>
            </div>

            <div className='flex flex-col lg:flex-row items-center justify-between relative z-10'>
                
                {/* Left Content */}
                <div className='flex-1 text-center lg:text-left'>
                    <div className='text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight'>
                        <p>Ready to Take Control</p>
                        <p className='mt-4 bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent'>
                            Of Your Health?
                        </p>
                    </div>
                    <p className='text-blue-100 text-lg mt-6 max-w-2xl'>
                        Join thousands of patients who trust Prescripto for their healthcare needs. 
                        Book your appointment today and experience seamless healthcare.
                    </p>
                    <div className='flex flex-col sm:flex-row gap-4 mt-8 justify-center lg:justify-start'>
                        <button 
                            onClick={() => { navigate('/login'); scrollTo(0, 0) }} 
                            className='bg-white text-blue-600 px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-3'
                        >
                            Get Started Free
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                            </svg>
                        </button>
                        <button 
                            onClick={() => { navigate('/doctors'); scrollTo(0, 0) }} 
                            className='border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-blue-600 transition-all duration-300'
                        >
                            Browse Doctors
                        </button>
                    </div>
                    
                    {/* Stats */}
                    <div className='flex flex-wrap justify-center lg:justify-start gap-6 mt-12'>
                        <div className='text-center'>
                            <p className='text-2xl font-bold text-white'>150+</p>
                            <p className='text-blue-100 text-sm'>Expert Doctors</p>
                        </div>
                        <div className='text-center'>
                            <p className='text-2xl font-bold text-white'>1000+</p>
                            <p className='text-blue-100 text-sm'>Happy Patients</p>
                        </div>
                        <div className='text-center'>
                            <p className='text-2xl font-bold text-white'>24/7</p>
                            <p className='text-blue-100 text-sm'>Support</p>
                        </div>
                    </div>
                </div>

                {/* Right Image */}
                <div className='hidden lg:block lg:w-2/5 relative mt-8 lg:mt-0'>
                    <div className="relative">
                        <div className="absolute -inset-4 bg-white/20 rounded-2xl blur-xl animate-pulse"></div>
                        <img 
                            className='w-full max-w-md relative z-10 transform hover:scale-105 transition-transform duration-500' 
                            src={assets.appointment_img} 
                            alt="Healthcare Appointment" 
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Banner