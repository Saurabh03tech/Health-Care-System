import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../context/AppContext'
import axios from 'axios'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'

const Login = () => {
  const [state, setState] = useState('Sign Up')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const navigate = useNavigate()
  const { backendUrl, token, setToken } = useContext(AppContext)

  const onSubmitHandler = async (event) => {
    event.preventDefault();

    try {
      if (state === 'Sign Up') {
        const { data } = await axios.post(backendUrl + '/api/user/register', { name, email, password })
        if (data.success) {
          localStorage.setItem('token', data.token)
          setToken(data.token)
          toast.success('Account created successfully!')
        } else {
          toast.error(data.message)
        }
      } else {
        const { data } = await axios.post(backendUrl + '/api/user/login', { email, password })
        if (data.success) {
          localStorage.setItem('token', data.token)
          setToken(data.token)
          toast.success('Welcome back!')
        } else {
          toast.error(data.message)
        }
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message)
    }
  }

  useEffect(() => {
    if (token) {
      navigate('/')
    }
  }, [token])

  return (
    <div className='min-h-[80vh] flex items-center justify-center p-4'>
      <div className='flex flex-col lg:flex-row items-center gap-12 max-w-6xl w-full'>
        
        {/* Left Side - Illustration */}
        <div className='lg:w-1/2 text-center lg:text-left'>
          <h1 className='text-4xl lg:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-6'>
            Welcome to HealthCare
          </h1>
          <p className='text-gray-600 text-lg mb-8 max-w-md mx-auto lg:mx-0'>
            Join thousands of patients who trust us for their healthcare journey. 
            Your path to better health starts here.
          </p>
          <div className='bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-8 text-white shadow-2xl'>
            <div className='flex items-center gap-4 mb-6'>
              <div className='w-12 h-12 bg-white/20 rounded-full flex items-center justify-center'>
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <div>
                <p className='font-semibold'>Secure & Private</p>
                <p className='text-blue-100 text-sm'>Your data is always protected</p>
              </div>
            </div>
            <div className='flex items-center gap-4'>
              <div className='w-12 h-12 bg-white/20 rounded-full flex items-center justify-center'>
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <div>
                <p className='font-semibold'>Easy Booking</p>
                <p className='text-blue-100 text-sm'>Schedule appointments in minutes</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className='lg:w-1/2 w-full max-w-md'>
          <form onSubmit={onSubmitHandler} className='bg-white rounded-3xl p-8 shadow-2xl border border-gray-100'>
            <div className='text-center mb-8'>
              <h2 className='text-3xl font-bold text-gray-800'>
                {state === 'Sign Up' ? 'Create Account' : 'Welcome Back'}
              </h2>
              <p className='text-gray-600 mt-2'>
                {state === 'Sign Up' ? 'Join us today' : 'Sign in to your account'}
              </p>
            </div>

            {state === 'Sign Up' && (
              <div className='mb-6'>
                <label className='block text-gray-700 text-sm font-medium mb-2'>Full Name</label>
                <input 
                  onChange={(e) => setName(e.target.value)} 
                  value={name} 
                  className='w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all' 
                  type="text" 
                  placeholder="Enter your full name" 
                  required 
                />
              </div>
            )}

            <div className='mb-6'>
              <label className='block text-gray-700 text-sm font-medium mb-2'>Email Address</label>
              <input 
                onChange={(e) => setEmail(e.target.value)} 
                value={email} 
                className='w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all' 
                type="email" 
                placeholder="Enter your email" 
                required 
              />
            </div>

            <div className='mb-6'>
              <label className='block text-gray-700 text-sm font-medium mb-2'>Password</label>
              <input 
                onChange={(e) => setPassword(e.target.value)} 
                value={password} 
                className='w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all' 
                type="password" 
                placeholder="Enter your password" 
                required 
              />
            </div>

            <button 
              type='submit'
              className='w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 mb-6'
            >
              {state === 'Sign Up' ? 'Create Account' : 'Sign In'}
            </button>

            <div className='text-center'>
              {state === 'Sign Up' ? (
                <p className='text-gray-600'>
                  Already have an account?{' '}
                  <span 
                    onClick={() => setState('Login')} 
                    className='text-blue-600 font-semibold cursor-pointer hover:text-blue-700 transition-colors'
                  >
                    Sign in here
                  </span>
                </p>
              ) : (
                <p className='text-gray-600'>
                  Don't have an account?{' '}
                  <span 
                    onClick={() => setState('Sign Up')} 
                    className='text-blue-600 font-semibold cursor-pointer hover:text-blue-700 transition-colors'
                  >
                    Create one here
                  </span>
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Login