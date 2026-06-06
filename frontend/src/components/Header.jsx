import React from 'react'
import { assets } from '../assets/assets'

const Header = () => {
    return (
        <div className='flex flex-col md:flex-row bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 rounded-3xl px-6 md:px-12 lg:px-16 shadow-2xl overflow-hidden relative'>
            
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 left-0 w-72 h-72 bg-white rounded-full -translate-x-1/2 -translate-y-1/2"></div>
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full translate-x-1/3 translate-y-1/3"></div>
            </div>

            {/* Header Left */}
            <div className='md:w-1/2 flex flex-col items-start justify-center gap-6 py-12 md:py-16 lg:py-20 relative z-10'>
                <p className='text-4xl md:text-5xl lg:text-6xl text-white font-bold leading-tight'>
                    Find & Book <br />
                    <span className="bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
                        Trusted Doctors
                    </span>
                </p>
                <p className='text-blue-100 text-lg leading-relaxed max-w-md'>
                    Connect with certified healthcare professionals. Schedule appointments effortlessly and take control of your health journey.
                </p>
                <div className='flex flex-col sm:flex-row items-center gap-4 mt-4'>
                    <a href='#speciality' className='flex items-center gap-3 bg-white text-blue-600 px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 group'>
                        Book Appointment 
                        <img className='w-4 group-hover:translate-x-1 transition-transform' src={assets.arrow_icon} alt="" />
                    </a>
                    <div className='flex items-center gap-3 text-white'>
                        <img className='w-24' src={assets.group_profiles} alt="Trusted by patients" />
                        <span className='text-sm text-blue-100'>5000+ Happy Patients</span>
                    </div>
                </div>
            </div>

            {/* Header Right */}
            <div className='md:w-1/2 relative flex items-end justify-center md:justify-end pt-8 md:pt-0'>
                <div className="relative">
                    <div className="absolute -inset-4 bg-white/20 rounded-2xl blur-xl"></div>
                    <img 
                        className='w-full max-w-lg md:max-w-none md:h-[500px] object-contain relative z-10 transform hover:scale-105 transition-transform duration-500' 
                        src={assets.header_img} 
                        alt="Healthcare Professional" 
                    />
                </div>
                
                {/* Floating Elements */}
                <div className="absolute top-10 left-10 bg-white/10 backdrop-blur-lg rounded-2xl p-4 shadow-2xl border border-white/20">
                    <div className="flex items-center gap-3">
                        <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                        <span className="text-white text-sm font-medium">24/7 Available</span>
                    </div>
                </div>
                
                <div className="absolute bottom-20 right-10 bg-white/10 backdrop-blur-lg rounded-2xl p-4 shadow-2xl border border-white/20">
                    <div className="text-white text-center">
                        <p className="text-2xl font-bold">100+</p>
                        <p className="text-xs">Expert Doctors</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Header