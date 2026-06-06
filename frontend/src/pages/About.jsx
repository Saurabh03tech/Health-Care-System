import React from 'react'
import { assets } from '../assets/assets'

const About = () => {
  return (
    <div className='min-h-screen py-8 fade-in'>
      {/* Hero Section */}
      <div className='text-center mb-16'>
        <h1 className='text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-6'>
          About HealthCare
        </h1>
        <p className='text-gray-600 text-xl max-w-3xl mx-auto leading-relaxed'>
          Revolutionizing healthcare access through technology. We're committed to making quality 
          healthcare accessible, affordable, and convenient for everyone.
        </p>
      </div>

      {/* Main Content */}
      <div className='flex flex-col lg:flex-row items-center gap-12 mb-20'>
        <div className='lg:w-1/2'>
          <div className='relative group'>
            <div className="absolute -inset-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-3xl blur-lg opacity-20 group-hover:opacity-30 transition-opacity"></div>
            <img 
              className='w-full rounded-2xl shadow-2xl relative z-10 transform group-hover:scale-105 transition-transform duration-500' 
              src={assets.about_image} 
              alt="About HealthCare" 
            />
          </div>
        </div>
        
        <div className='lg:w-1/2'>
          <div className='space-y-6 text-gray-600 text-lg leading-relaxed'>
            <p>
              Welcome to <span className='font-semibold text-blue-600'>HealthCare</span>, your trusted partner 
              in managing your healthcare needs conveniently and efficiently. At HealthCare, we understand 
              the challenges individuals face when it comes to scheduling doctor appointments and managing 
              their health records.
            </p>
            
            <p>
              Our platform bridges the gap between patients and healthcare providers, offering a seamless 
              experience that puts your health first. We believe that everyone deserves access to quality 
              healthcare without the usual hassles.
            </p>

            <div className='bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-6 border border-blue-100'>
              <h3 className='text-xl font-semibold text-gray-800 mb-3'>Our Vision</h3>
              <p className='text-gray-700'>
                To create a world where healthcare is accessible to all, technology enhances patient care, 
                and everyone can take control of their health journey with confidence and ease.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Why Choose Us Section */}
      <div className='mb-20'>
        <div className='text-center mb-12'>
          <h2 className='text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4'>
            Why Choose HealthCare?
          </h2>
          <p className='text-gray-600 text-lg'>
            Experience healthcare that puts you first with these key benefits
          </p>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
          <div className='bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover-lift group text-center'>
            <div className='w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-200 transition-colors'>
              <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className='text-xl font-semibold text-gray-800 mb-4'>Lightning Fast</h3>
            <p className='text-gray-600'>
              Book appointments in minutes, not days. Our streamlined process saves you time and effort.
            </p>
          </div>

          <div className='bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover-lift group text-center'>
            <div className='w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-green-200 transition-colors'>
              <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h3 className='text-xl font-semibold text-gray-800 mb-4'>Verified Doctors</h3>
            <p className='text-gray-600'>
              All our healthcare professionals are thoroughly verified and certified for your peace of mind.
            </p>
          </div>

          <div className='bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover-lift group text-center'>
            <div className='w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-purple-200 transition-colors'>
              <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h3 className='text-xl font-semibold text-gray-800 mb-4'>Secure & Private</h3>
            <p className='text-gray-600'>
              Your health data is protected with enterprise-grade security and privacy measures.
            </p>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className='bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-12 text-white text-center mb-20'>
        <div className='grid grid-cols-2 md:grid-cols-4 gap-8'>
          <div>
            <p className='text-4xl font-bold mb-2'>150+</p>
            <p className='text-blue-100'>Expert Doctors</p>
          </div>
          <div>
            <p className='text-4xl font-bold mb-2'>1000+</p>
            <p className='text-blue-100'>Happy Patients</p>
          </div>
          <div>
            <p className='text-4xl font-bold mb-2'>24/7</p>
            <p className='text-blue-100'>Support</p>
          </div>
          <div>
            <p className='text-4xl font-bold mb-2'>78%</p>
            <p className='text-blue-100'>Success Rate</p>
          </div>
        </div>
      </div>

      {/* Mission Section */}
      <div className='text-center'>
        <h2 className='text-3xl font-bold text-gray-800 mb-8'>Our Commitment to You</h2>
        <div className='max-w-4xl mx-auto'>
          <p className='text-gray-600 text-lg leading-relaxed mb-6'>
            At HealthCare, we're committed to excellence in healthcare technology. We continuously 
            strive to enhance our platform, integrating the latest advancements to improve user 
            experience and deliver superior service.
          </p>
          <p className='text-gray-600 text-lg leading-relaxed'>
            Whether you're booking your first appointment or managing ongoing care, HealthCare is 
            here to support you every step of the way. Your health journey is our priority, and 
            we're dedicated to making it as smooth and effective as possible.
          </p>
        </div>
      </div>
    </div>
  )
}

export default About