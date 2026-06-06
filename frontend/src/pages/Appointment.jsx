import React, { useContext, useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import { assets } from '../assets/assets'
import RelatedDoctors from '../components/RelatedDoctors'
import axios from 'axios'
import { toast } from 'react-toastify'

const Appointment = () => {
    const { docId } = useParams()
    const { doctors, currencySymbol, backendUrl, token, getDoctosData } = useContext(AppContext)
    const daysOfWeek = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']

    const [docInfo, setDocInfo] = useState(false)
    const [docSlots, setDocSlots] = useState([])
    const [slotIndex, setSlotIndex] = useState(0)
    const [slotTime, setSlotTime] = useState('')
    const [loading, setLoading] = useState(false)

    const navigate = useNavigate()

    const fetchDocInfo = async () => {
        const docInfo = doctors.find((doc) => doc._id === docId)
        setDocInfo(docInfo)
    }

    const getAvailableSolts = async () => {
        setDocSlots([])
        let today = new Date()

        for (let i = 0; i < 7; i++) {
            let currentDate = new Date(today)
            currentDate.setDate(today.getDate() + i)

            let endTime = new Date()
            endTime.setDate(today.getDate() + i)
            endTime.setHours(21, 0, 0, 0)

            if (today.getDate() === currentDate.getDate()) {
                currentDate.setHours(currentDate.getHours() > 10 ? currentDate.getHours() + 1 : 10)
                currentDate.setMinutes(currentDate.getMinutes() > 30 ? 30 : 0)
            } else {
                currentDate.setHours(10)
                currentDate.setMinutes(0)
            }

            let timeSlots = [];

            while (currentDate < endTime) {
                let formattedTime = currentDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

                let day = currentDate.getDate()
                let month = currentDate.getMonth() + 1
                let year = currentDate.getFullYear()

                const slotDate = day + "_" + month + "_" + year
                const slotTime = formattedTime

                const isSlotAvailable = docInfo.slots_booked[slotDate] && docInfo.slots_booked[slotDate].includes(slotTime) ? false : true

                if (isSlotAvailable) {
                    timeSlots.push({
                        datetime: new Date(currentDate),
                        time: formattedTime
                    })
                }

                currentDate.setMinutes(currentDate.getMinutes() + 30);
            }

            setDocSlots(prev => ([...prev, timeSlots]))
        }
    }

    const bookAppointment = async () => {
        if (!token) {
            toast.warning('Please login to book an appointment')
            return navigate('/login')
        }

        if (!slotTime) {
            toast.warning('Please select a time slot')
            return
        }

        setLoading(true)

        const date = docSlots[slotIndex][0].datetime
        let day = date.getDate()
        let month = date.getMonth() + 1
        let year = date.getFullYear()
        const slotDate = day + "_" + month + "_" + year

        try {
            const { data } = await axios.post(backendUrl + '/api/user/book-appointment', 
                { docId, slotDate, slotTime }, 
                { headers: { token } }
            )
            if (data.success) {
                toast.success('🎉 Appointment booked successfully!')
                getDoctosData()
                navigate('/my-appointments')
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            console.log(error)
            toast.error(error.response?.data?.message || 'Failed to book appointment')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        if (doctors.length > 0) {
            fetchDocInfo()
        }
    }, [doctors, docId])

    useEffect(() => {
        if (docInfo) {
            getAvailableSolts()
        }
    }, [docInfo])

    return docInfo ? (
        <div className='min-h-screen py-8 fade-in'>
            {/* Doctor Details Section */}
            <div className='flex flex-col lg:flex-row gap-8 mb-12'>
                <div className='lg:w-1/3'>
                    <div className='relative group'>
                        <div className="absolute -inset-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-3xl blur-lg opacity-20 group-hover:opacity-30 transition-opacity"></div>
                        <img 
                            className='w-full rounded-2xl shadow-2xl relative z-10 transform group-hover:scale-105 transition-transform duration-500' 
                            src={docInfo.image} 
                            alt={docInfo.name} 
                        />
                    </div>
                </div>

                <div className='lg:w-2/3 bg-white rounded-3xl p-8 shadow-2xl border border-gray-100'>
                    <div className='flex flex-col sm:flex-row sm:items-center justify-between mb-6'>
                        <div>
                            <h1 className='flex items-center gap-3 text-3xl font-bold text-gray-800'>
                                {docInfo.name} 
                                <img className='w-6' src={assets.verified_icon} alt="Verified" />
                            </h1>
                            <div className='flex items-center gap-3 mt-2 text-gray-600'>
                                <p className='text-lg'>{docInfo.degree} - {docInfo.speciality}</p>
                                <span className='px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-sm font-medium'>
                                    {docInfo.experience}
                                </span>
                            </div>
                        </div>
                        
                        <div className={`mt-4 sm:mt-0 px-4 py-2 rounded-full text-sm font-medium ${
                            docInfo.available 
                                ? 'bg-green-100 text-green-800 border border-green-200' 
                                : 'bg-gray-100 text-gray-600 border border-gray-200'
                        }`}>
                            {docInfo.available ? '✅ Available Today' : '❌ Not Available'}
                        </div>
                    </div>

                    {/* About Section */}
                    <div className='mb-6'>
                        <div className='flex items-center gap-2 mb-3'>
                            <img className='w-5' src={assets.info_icon} alt="About" />
                            <h3 className='text-xl font-semibold text-gray-800'>About Doctor</h3>
                        </div>
                        <p className='text-gray-600 leading-relaxed text-lg'>{docInfo.about}</p>
                    </div>

                    {/* Fee Section */}
                    <div className='bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-6 border border-blue-100'>
                        <div className='flex items-center justify-between'>
                            <div>
                                <p className='text-gray-600 font-medium'>Appointment Fee</p>
                                <p className='text-2xl font-bold text-gray-800'>{currencySymbol}{docInfo.fees}</p>
                            </div>
                            <div className='text-right'>
                                <p className='text-green-600 font-semibold'>✅ Free Follow-up</p>
                                <p className='text-gray-500 text-sm'>Within 7 days</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Booking Section */}
            <div className='bg-white rounded-3xl shadow-2xl border border-gray-100 p-8 mb-16'>
                <h2 className='text-2xl font-bold text-gray-800 mb-2'>Book Your Appointment</h2>
                <p className='text-gray-600 mb-8'>Select your preferred date and time</p>

                {/* Date Selection */}
                <div className='mb-8'>
                    <h3 className='text-lg font-semibold text-gray-800 mb-4'>Select Date</h3>
                    <div className='flex gap-4 overflow-x-auto pb-4'>
                        {docSlots.length > 0 && docSlots.map((item, index) => (
                            <div 
                                onClick={() => setSlotIndex(index)} 
                                key={index} 
                                className={`flex flex-col items-center justify-center min-w-24 py-6 rounded-2xl cursor-pointer transition-all duration-300 ${
                                    slotIndex === index 
                                        ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg scale-105' 
                                        : 'bg-gray-50 text-gray-600 hover:bg-gray-100 border border-gray-200'
                                }`}
                            >
                                <p className='font-semibold'>{item[0] && daysOfWeek[item[0].datetime.getDay()]}</p>
                                <p className='text-2xl font-bold mt-1'>{item[0] && item[0].datetime.getDate()}</p>
                                <p className='text-sm opacity-80 mt-1'>
                                    {item[0] && item[0].datetime.toLocaleDateString('en-US', { month: 'short' })}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Time Selection */}
                <div className='mb-8'>
                    <h3 className='text-lg font-semibold text-gray-800 mb-4'>Available Time Slots</h3>
                    <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3'>
                        {docSlots.length > 0 && docSlots[slotIndex].map((item, index) => (
                            <button
                                onClick={() => setSlotTime(item.time)}
                                key={index}
                                className={`py-3 px-4 rounded-xl font-medium transition-all duration-300 ${
                                    item.time === slotTime
                                        ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg transform scale-105'
                                        : 'bg-gray-50 text-gray-700 hover:bg-blue-50 hover:text-blue-600 border border-gray-200'
                                }`}
                            >
                                {item.time.toLowerCase()}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Book Button */}
                <div className='flex justify-center'>
                    <button 
                        onClick={bookAppointment}
                        disabled={loading || !slotTime}
                        className={`px-16 py-4 rounded-2xl font-semibold text-lg shadow-2xl transform transition-all duration-300 ${
                            loading || !slotTime
                                ? 'bg-gray-400 text-gray-200 cursor-not-allowed'
                                : 'bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:scale-105 hover:shadow-xl'
                        }`}
                    >
                        {loading ? (
                            <div className='flex items-center gap-3'>
                                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                Booking...
                            </div>
                        ) : (
                            `Book Appointment - ${currencySymbol}${docInfo.fees}`
                        )}
                    </button>
                </div>
            </div>

            {/* Related Doctors */}
            <RelatedDoctors speciality={docInfo.speciality} docId={docId} />
        </div>
    ) : (
        <div className='min-h-screen flex items-center justify-center'>
            <div className="text-center">
                <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                <p className='text-gray-600 text-lg'>Loading doctor information...</p>
            </div>
        </div>
    )
}

export default Appointment