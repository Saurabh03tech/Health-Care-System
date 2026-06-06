import axios from 'axios';
import React, { useContext, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { AppContext } from '../context/AppContext';
import { toast } from 'react-toastify';

const Verify = () => {
    const [searchParams] = useSearchParams()
    const success = searchParams.get("success")
    const appointmentId = searchParams.get("appointmentId")
    const { backendUrl, token } = useContext(AppContext)
    const navigate = useNavigate()

    const verifyStripe = async () => {
        try {
            const { data } = await axios.post(backendUrl + "/api/user/verifyStripe", 
                { success, appointmentId }, 
                { headers: { token } }
            )

            if (data.success) {
                toast.success('✅ Payment verified successfully!')
            } else {
                toast.error('❌ Payment verification failed')
            }
            navigate("/my-appointments")
        } catch (error) {
            toast.error('❌ Error verifying payment')
            console.log(error)
            navigate("/my-appointments")
        }
    }

    useEffect(() => {
        if (token && appointmentId && success) {
            verifyStripe()
        }
    }, [token])

    return (
        <div className='min-h-[60vh] flex items-center justify-center fade-in'>
            <div className="text-center">
                <div className="w-20 h-20 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
                <h2 className='text-2xl font-bold text-gray-800 mb-2'>Verifying Payment</h2>
                <p className='text-gray-600'>Please wait while we confirm your payment...</p>
            </div>
        </div>
    )
}

export default Verify