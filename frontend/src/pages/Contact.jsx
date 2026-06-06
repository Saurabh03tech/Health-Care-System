import React, { useState } from 'react'
import { assets } from '../assets/assets'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission here
    alert('Thank you for your message! We will get back to you soon.')
    setFormData({ name: '', email: '', subject: '', message: '' })
  }

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  return (
    <div className='min-h-screen py-8 fade-in'>
      {/* Header Section */}
      <div className='text-center mb-16'>
        <h1 className='text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4'>
          Get In Touch
        </h1>
        <p className='text-gray-600 text-xl max-w-2xl mx-auto'>
          We're here to help! Reach out to us with any questions or concerns.
        </p>
      </div>

      <div className='grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto'>
        
        {/* Contact Information */}
        <div className='space-y-8'>
          <div className='bg-white rounded-2xl shadow-lg border border-gray-100 p-8 hover-lift'>
            <h2 className='text-2xl font-bold text-gray-800 mb-6'>Our Office</h2>
            
            <div className='space-y-6'>
              <div className='flex items-start gap-4'>
                <div className='w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0'>
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className='font-semibold text-gray-800 mb-1'>Address</h3>
                  <p className='text-gray-600'>University of Hyderabad</p>
                  <p className='text-gray-600'>Gachibowli,Hyderabad,Telangana</p>
                </div>
              </div>

              <div className='flex items-start gap-4'>
                <div className='w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0'>
                  <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <h3 className='font-semibold text-gray-800 mb-1'>Phone</h3>
                  <p className='text-gray-600'>+91-7898303447</p>
                  <p className='text-gray-600 text-sm'>Mon-Fri from 8am to 6pm</p>
                </div>
              </div>

              <div className='flex items-start gap-4'>
                <div className='w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center flex-shrink-0'>
                  <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h3 className='font-semibold text-gray-800 mb-1'>Email</h3>
                  <p className='text-gray-600'>hello@HealthCare.com</p>
                  <p className='text-gray-600 text-sm'>We reply within 24 hours</p>
                </div>
              </div>
            </div>
          </div>

          {/* Careers Section */}
          <div className='bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-8 text-white'>
            <h3 className='text-xl font-bold mb-4'>Join Our Team</h3>
            <p className='text-blue-100 mb-6'>
              We're always looking for talented individuals who are passionate about transforming healthcare.
            </p>
            <button className='bg-white text-blue-600 px-6 py-3 rounded-xl font-semibold hover:scale-105 transform transition-all duration-300 shadow-lg'>
              Explore Job Opportunities
            </button>
          </div>

          {/* Support Hours */}
          <div className='bg-white rounded-2xl shadow-lg border border-gray-100 p-6'>
            <h3 className='font-semibold text-gray-800 mb-4'>Support Hours</h3>
            <div className='space-y-2 text-sm text-gray-600'>
              <div className='flex justify-between'>
                <span>Monday - Friday</span>
                <span className='font-medium'>8:00 AM - 8:00 PM</span>
              </div>
              <div className='flex justify-between'>
                <span>Saturday</span>
                <span className='font-medium'>9:00 AM - 6:00 PM</span>
              </div>
              <div className='flex justify-between'>
                <span>Sunday</span>
                <span className='font-medium'>10:00 AM - 4:00 PM</span>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className='bg-white rounded-2xl shadow-lg border border-gray-100 p-8 hover-lift'>
          <h2 className='text-2xl font-bold text-gray-800 mb-2'>Send us a Message</h2>
          <p className='text-gray-600 mb-8'>We'll get back to you as soon as possible</p>

          <form onSubmit={handleSubmit} className='space-y-6'>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-2'>Full Name</label>
                <input
                  type='text'
                  name='name'
                  value={formData.name}
                  onChange={handleChange}
                  className='w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all'
                  placeholder='Your full name'
                  required
                />
              </div>
              
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-2'>Email Address</label>
                <input
                  type='email'
                  name='email'
                  value={formData.email}
                  onChange={handleChange}
                  className='w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all'
                  placeholder='your@email.com'
                  required
                />
              </div>
            </div>

            <div>
              <label className='block text-sm font-medium text-gray-700 mb-2'>Subject</label>
              <input
                type='text'
                name='subject'
                value={formData.subject}
                onChange={handleChange}
                className='w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all'
                placeholder='What is this regarding?'
                required
              />
            </div>

            <div>
              <label className='block text-sm font-medium text-gray-700 mb-2'>Message</label>
              <textarea
                name='message'
                value={formData.message}
                onChange={handleChange}
                rows={6}
                className='w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none'
                placeholder='Tell us how we can help you...'
                required
              />
            </div>

            <button
              type='submit'
              className='w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300'
            >
              Send Message
            </button>
          </form>
        </div>
      </div>

      {/* Map Section */}
      {/* <div className='mt-20 bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden'>
        <div className='h-96 bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center'>
          <div className='text-center'>
            <svg className="w-16 h-16 text-blue-600 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
            </svg>
            <p className='text-gray-600 text-lg'>Interactive Map Location</p>
            <p className='text-gray-500 text-sm'>54709 Willms Station, Suite 350, Washington, USA</p>
          </div>
        </div>
      </div> */}
    </div>
  )
}

export default Contact