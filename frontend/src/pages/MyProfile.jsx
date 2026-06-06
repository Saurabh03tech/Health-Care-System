import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../context/AppContext'
import axios from 'axios'
import { toast } from 'react-toastify'
import { assets } from '../assets/assets'

const MyProfile = () => {
    const [isEdit, setIsEdit] = useState(false)
    const [image, setImage] = useState(false)
    const [loading, setLoading] = useState(false)

    const { token, backendUrl, userData, setUserData, loadUserProfileData } = useContext(AppContext)

    const updateUserProfileData = async () => {
        try {
            setLoading(true)
            const formData = new FormData()

            formData.append('name', userData.name)
            formData.append('phone', userData.phone)
            formData.append('address', JSON.stringify(userData.address))
            formData.append('gender', userData.gender)
            formData.append('dob', userData.dob)

            image && formData.append('image', image)

            const { data } = await axios.post(backendUrl + '/api/user/update-profile', formData, { 
                headers: { token } 
            })

            if (data.success) {
                toast.success('Profile updated successfully! 🎉')
                await loadUserProfileData()
                setIsEdit(false)
                setImage(false)
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            console.log(error)
            toast.error('Failed to update profile')
        } finally {
            setLoading(false)
        }
    }

    return userData ? (
        <div className='min-h-screen py-8 fade-in'>
            <div className='max-w-4xl mx-auto'>
                {/* Header */}
                <div className='text-center mb-12'>
                    <h1 className='text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2'>
                        My Profile
                    </h1>
                    <p className='text-gray-600 text-lg'>
                        Manage your personal information and preferences
                    </p>
                </div>

                <div className='bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden'>
                    {/* Profile Header */}
                    <div className='bg-gradient-to-r from-blue-500 to-purple-600 p-8 text-white'>
                        <div className='flex flex-col md:flex-row items-center gap-6'>
                            <div className='relative group'>
                                {isEdit ? (
                                    <label htmlFor='image' className='cursor-pointer'>
                                        <div className='relative'>
                                            <img 
                                                className='w-32 h-32 rounded-full border-4 border-white shadow-2xl object-cover' 
                                                src={image ? URL.createObjectURL(image) : userData.image} 
                                                alt="Profile" 
                                            />
                                            <div className='absolute inset-0 bg-black/50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity'>
                                                <img className='w-8' src={assets.upload_icon} alt="Upload" />
                                            </div>
                                        </div>
                                        <input 
                                            onChange={(e) => setImage(e.target.files[0])} 
                                            type="file" 
                                            id="image" 
                                            hidden 
                                        />
                                    </label>
                                ) : (
                                    <img 
                                        className='w-32 h-32 rounded-full border-4 border-white shadow-2xl object-cover' 
                                        src={userData.image} 
                                        alt="Profile" 
                                    />
                                )}
                            </div>
                            
                            <div className='text-center md:text-left flex-1'>
                                {isEdit ? (
                                    <input 
                                        className='bg-transparent text-3xl font-bold text-center md:text-left border-b-2 border-white/50 focus:border-white outline-none w-full max-w-md'
                                        type="text" 
                                        onChange={(e) => setUserData(prev => ({ ...prev, name: e.target.value }))} 
                                        value={userData.name} 
                                    />
                                ) : (
                                    <h2 className='text-3xl font-bold'>{userData.name}</h2>
                                )}
                                <p className='text-blue-100 mt-2 text-lg'>{userData.email}</p>
                                <div className='flex flex-wrap gap-2 mt-4 justify-center md:justify-start'>
                                    <span className='bg-white/20 px-3 py-1 rounded-full text-sm'>Patient</span>
                                    <span className='bg-white/20 px-3 py-1 rounded-full text-sm'>Member since 2024</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Profile Content */}
                    <div className='p-8'>
                        {/* Contact Information */}
                        <div className='mb-8'>
                            <h3 className='text-xl font-semibold text-gray-800 mb-6 flex items-center gap-2'>
                                <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                </svg>
                                Contact Information
                            </h3>
                            
                            <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                                <div>
                                    <label className='block text-sm font-medium text-gray-700 mb-2'>Email Address</label>
                                    <div className='bg-gray-50 px-4 py-3 rounded-xl border border-gray-200'>
                                        <p className='text-blue-600 font-medium'>{userData.email}</p>
                                    </div>
                                </div>
                                
                                <div>
                                    <label className='block text-sm font-medium text-gray-700 mb-2'>Phone Number</label>
                                    {isEdit ? (
                                        <input 
                                            className='w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all'
                                            type="text" 
                                            onChange={(e) => setUserData(prev => ({ ...prev, phone: e.target.value }))} 
                                            value={userData.phone} 
                                        />
                                    ) : (
                                        <div className='bg-gray-50 px-4 py-3 rounded-xl border border-gray-200'>
                                            <p className='text-gray-800'>{userData.phone}</p>
                                        </div>
                                    )}
                                </div>

                                <div className='md:col-span-2'>
                                    <label className='block text-sm font-medium text-gray-700 mb-2'>Address</label>
                                    {isEdit ? (
                                        <div className='space-y-3'>
                                            <input 
                                                className='w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all'
                                                type="text" 
                                                placeholder="Address Line 1"
                                                onChange={(e) => setUserData(prev => ({ ...prev, address: { ...prev.address, line1: e.target.value } }))} 
                                                value={userData.address.line1} 
                                            />
                                            <input 
                                                className='w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all'
                                                type="text" 
                                                placeholder="Address Line 2"
                                                onChange={(e) => setUserData(prev => ({ ...prev, address: { ...prev.address, line2: e.target.value } }))} 
                                                value={userData.address.line2} 
                                            />
                                        </div>
                                    ) : (
                                        <div className='bg-gray-50 px-4 py-3 rounded-xl border border-gray-200'>
                                            <p className='text-gray-800'>{userData.address.line1}</p>
                                            <p className='text-gray-800'>{userData.address.line2}</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Basic Information */}
                        <div className='mb-8'>
                            <h3 className='text-xl font-semibold text-gray-800 mb-6 flex items-center gap-2'>
                                <svg className="w-6 h-6 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                </svg>
                                Basic Information
                            </h3>
                            
                            <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                                <div>
                                    <label className='block text-sm font-medium text-gray-700 mb-2'>Gender</label>
                                    {isEdit ? (
                                        <select 
                                            className='w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all'
                                            onChange={(e) => setUserData(prev => ({ ...prev, gender: e.target.value }))} 
                                            value={userData.gender}
                                        >
                                            <option value="Not Selected">Select Gender</option>
                                            <option value="Male">Male</option>
                                            <option value="Female">Female</option>
                                            <option value="Other">Other</option>
                                        </select>
                                    ) : (
                                        <div className='bg-gray-50 px-4 py-3 rounded-xl border border-gray-200'>
                                            <p className='text-gray-800'>{userData.gender}</p>
                                        </div>
                                    )}
                                </div>
                                
                                <div>
                                    <label className='block text-sm font-medium text-gray-700 mb-2'>Date of Birth</label>
                                    {isEdit ? (
                                        <input 
                                            className='w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all'
                                            type='date' 
                                            onChange={(e) => setUserData(prev => ({ ...prev, dob: e.target.value }))} 
                                            value={userData.dob} 
                                        />
                                    ) : (
                                        <div className='bg-gray-50 px-4 py-3 rounded-xl border border-gray-200'>
                                            <p className='text-gray-800'>{userData.dob}</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className='flex flex-col sm:flex-row gap-4 justify-center pt-6 border-t border-gray-200'>
                            {isEdit ? (
                                <>
                                    <button 
                                        onClick={updateUserProfileData}
                                        disabled={loading}
                                        className={`px-8 py-3 rounded-xl font-semibold shadow-lg transition-all duration-300 ${
                                            loading 
                                                ? 'bg-gray-400 text-gray-200 cursor-not-allowed' 
                                                : 'bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:scale-105 hover:shadow-xl'
                                        }`}
                                    >
                                        {loading ? (
                                            <div className='flex items-center gap-2'>
                                                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                                Saving...
                                            </div>
                                        ) : 'Save Changes'}
                                    </button>
                                    <button 
                                        onClick={() => { setIsEdit(false); setImage(false); }}
                                        className='px-8 py-3 border border-gray-300 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-all'
                                    >
                                        Cancel
                                    </button>
                                </>
                            ) : (
                                <button 
                                    onClick={() => setIsEdit(true)}
                                    className='px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-semibold shadow-lg hover:scale-105 hover:shadow-xl transition-all duration-300'
                                >
                                    Edit Profile
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    ) : (
        <div className='min-h-screen flex items-center justify-center'>
            <div className="text-center">
                <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                <p className='text-gray-600 text-lg'>Loading profile...</p>
            </div>
        </div>
    )
}

export default MyProfile