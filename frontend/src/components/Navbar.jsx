import React, { useContext, useState } from 'react'
import { assets } from '../assets/assets'
import { NavLink, useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'

const Navbar = () => {
  const navigate = useNavigate()
  const [showMenu, setShowMenu] = useState(false)
  const { token, setToken, userData } = useContext(AppContext)

  const logout = () => {
    localStorage.removeItem('token')
    setToken(false)
    navigate('/login')
  }

  return (
    <div className='flex items-center justify-between text-sm py-6 mb-8 border-b border-blue-100 bg-white/80 backdrop-blur-lg sticky top-0 z-50 px-4 sm:px-[5%] lg:px-[10%]'>
      <img 
        onClick={() => navigate('/')} 
        className='w-44 cursor-pointer transform hover:scale-105 transition-transform duration-300' 
        src={assets.logo} 
        alt="Health Care" 
      />
      
      {/* Desktop Menu */}
      <ul className='hidden md:flex items-center gap-8 font-medium'>
        <NavLink to='/' className={({ isActive }) => 
          `py-2 px-3 rounded-lg transition-all duration-300 ${
            isActive 
              ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg' 
              : 'text-gray-600 hover:bg-blue-50 hover:text-blue-600'
          }`
        }>
          <li>HOME</li>
        </NavLink>
        <NavLink to='/doctors' className={({ isActive }) => 
          `py-2 px-3 rounded-lg transition-all duration-300 ${
            isActive 
              ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg' 
              : 'text-gray-600 hover:bg-blue-50 hover:text-blue-600'
          }`
        }>
          <li>ALL DOCTORS</li>
        </NavLink>
        <NavLink to='/about' className={({ isActive }) => 
          `py-2 px-3 rounded-lg transition-all duration-300 ${
            isActive 
              ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg' 
              : 'text-gray-600 hover:bg-blue-50 hover:text-blue-600'
          }`
        }>
          <li>ABOUT</li>
        </NavLink>
        <NavLink to='/contact' className={({ isActive }) => 
          `py-2 px-3 rounded-lg transition-all duration-300 ${
            isActive 
              ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg' 
              : 'text-gray-600 hover:bg-blue-50 hover:text-blue-600'
          }`
        }>
          <li>CONTACT</li>
        </NavLink>
      </ul>

      <div className='flex items-center gap-4'>
        {token && userData ? (
          <div className='flex items-center gap-3 cursor-pointer group relative'>
            <div className='flex items-center gap-2'>
              <img className='w-10 h-10 rounded-full border-2 border-blue-200 shadow-md' src={userData.image} alt="Profile" />
              <span className='text-gray-700 font-medium hidden lg:block'>{userData.name}</span>
              <img className='w-3 transition-transform group-hover:rotate-180' src={assets.dropdown_icon} alt="" />
            </div>
            <div className='absolute top-full right-0 pt-4 text-base font-medium text-gray-600 z-20 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300'>
              <div className='min-w-48 bg-white rounded-xl shadow-2xl border border-gray-100 flex flex-col gap-2 p-4'>
                <p onClick={() => navigate('/my-profile')} className='hover:bg-blue-50 hover:text-blue-600 px-3 py-2 rounded-lg transition-all cursor-pointer'>My Profile</p>
                <p onClick={() => navigate('/my-appointments')} className='hover:bg-blue-50 hover:text-blue-600 px-3 py-2 rounded-lg transition-all cursor-pointer'>My Appointments</p>
                <hr className='my-1' />
                <p onClick={logout} className='hover:bg-red-50 hover:text-red-600 px-3 py-2 rounded-lg transition-all cursor-pointer'>Logout</p>
              </div>
            </div>
          </div>
        ) : (
          <button 
            onClick={() => navigate('/login')} 
            className='bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-3 rounded-full font-medium shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 hidden md:block'
          >
            Get Started
          </button>
        )}
        
        {/* Mobile Menu Button */}
        <img 
          onClick={() => setShowMenu(true)} 
          className='w-7 md:hidden cursor-pointer hover:scale-110 transition-transform' 
          src={assets.menu_icon} 
          alt="Menu" 
        />
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden fixed inset-0 z-50 transition-all duration-300 ${
        showMenu ? 'opacity-100 visible' : 'opacity-0 invisible'
      }`}>
        <div className={`absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-300 ${
          showMenu ? 'opacity-100' : 'opacity-0'
        }`} onClick={() => setShowMenu(false)}></div>
        
        <div className={`absolute right-0 top-0 bottom-0 w-80 bg-white shadow-2xl transform transition-transform duration-300 ${
          showMenu ? 'translate-x-0' : 'translate-x-full'
        }`}>
          <div className='flex items-center justify-between p-6 border-b border-gray-100'>
            <img src={assets.logo} className='w-32' alt="Prescripto" />
            <img 
              onClick={() => setShowMenu(false)} 
              src={assets.cross_icon} 
              className='w-6 cursor-pointer hover:scale-110 transition-transform' 
              alt="Close" 
            />
          </div>
          
          <ul className='flex flex-col gap-1 p-6 text-lg font-medium'>
            <NavLink onClick={() => setShowMenu(false)} to='/'>
              <p className='px-4 py-3 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-all'>HOME</p>
            </NavLink>
            <NavLink onClick={() => setShowMenu(false)} to='/doctors'>
              <p className='px-4 py-3 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-all'>ALL DOCTORS</p>
            </NavLink>
            <NavLink onClick={() => setShowMenu(false)} to='/about'>
              <p className='px-4 py-3 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-all'>ABOUT</p>
            </NavLink>
            <NavLink onClick={() => setShowMenu(false)} to='/contact'>
              <p className='px-4 py-3 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-all'>CONTACT</p>
            </NavLink>
            
            {!token && (
              <button 
                onClick={() => { setShowMenu(false); navigate('/login'); }} 
                className='mt-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-full font-medium shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300'
              >
                Get Started
              </button>
            )}
          </ul>
        </div>
      </div>
    </div>
  )
}

export default Navbar