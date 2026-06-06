import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div className='mt-32 bg-gradient-to-br from-gray-900 to-blue-900 text-white rounded-t-3xl overflow-hidden'>
      <div className='relative'>
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-72 h-72 bg-white rounded-full -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full translate-x-1/3 translate-y-1/3"></div>
        </div>
        
        <div className='flex flex-col lg:grid grid-cols-4 gap-12 py-16 px-8 sm:px-12 relative z-10'>
          
          {/* Company Info */}
          <div className='lg:col-span-2'>
            <img className='mb-6 w-40' src={assets.logo} alt="Prescripto" />
            <p className='text-gray-300 leading-7 max-w-md text-lg'>
              Your trusted partner in healthcare. We connect patients with the best medical professionals 
              for seamless appointment booking and comprehensive healthcare management.
            </p>
            <div className='flex gap-4 mt-6'>
              <div className='w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center cursor-pointer hover:bg-blue-500 transition-colors'>
                <span className='text-sm font-bold'>f</span>
              </div>
              <div className='w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center cursor-pointer hover:bg-purple-500 transition-colors'>
                <span className='text-sm font-bold'>in</span>
              </div>
              <div className='w-10 h-10 bg-pink-600 rounded-full flex items-center justify-center cursor-pointer hover:bg-pink-500 transition-colors'>
                <span className='text-sm font-bold'>ig</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <p className='text-xl font-bold mb-6 text-white'>Quick Links</p>
            <ul className='flex flex-col gap-4 text-gray-300'>
              <li className='hover:text-white cursor-pointer transition-colors hover:translate-x-2 transform duration-300'>Home</li>
              <li className='hover:text-white cursor-pointer transition-colors hover:translate-x-2 transform duration-300'>About us</li>
              <li className='hover:text-white cursor-pointer transition-colors hover:translate-x-2 transform duration-300'>Our Doctors</li>
              <li className='hover:text-white cursor-pointer transition-colors hover:translate-x-2 transform duration-300'>Services</li>
              <li className='hover:text-white cursor-pointer transition-colors hover:translate-x-2 transform duration-300'>Privacy policy</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <p className='text-xl font-bold mb-6 text-white'>Contact Us</p>
            <ul className='flex flex-col gap-4 text-gray-300'>
              <li className='flex items-center gap-3 hover:text-white transition-colors'>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                +91-7898303474
              </li>
              <li className='flex items-center gap-3 hover:text-white transition-colors'>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                hello@Healthcare.com
              </li>
              <li className='flex items-center gap-3 hover:text-white transition-colors'>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                University of Hyderabad,Gachibowli,Hyderabad,Telengana
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className='border-t border-gray-700 py-6'>
          <div className='px-8 sm:px-12'>
            <p className='text-center text-gray-400 text-sm'>
              © 2024 HealthCare. All rights reserved. | Designed with ❤️ for better healthcare
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Footer