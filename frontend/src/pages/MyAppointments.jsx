import React, {
  useContext,
  useEffect,
  useState
} from 'react'

import {
  useNavigate
} from 'react-router-dom'

import {
  AppContext
} from '../context/AppContext'

import axios from 'axios'

import {
  toast
} from 'react-toastify'

const MyAppointments = () => {

  const {
    backendUrl,
    token
  } = useContext(AppContext)

  const navigate = useNavigate()

  const [appointments, setAppointments] =
    useState([])

  const [loading, setLoading] =
    useState(true)


  const months = [

    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec"

  ];


  const slotDateFormat = (
    slotDate
  ) => {

    const dateArray =
      slotDate.split('_')

    return `${dateArray[0]} ${months[Number(dateArray[1]) - 1]} ${dateArray[2]}`

  }


  const getUserAppointments =
    async () => {

    try {

      setLoading(true)

      const { data } =
        await axios.get(

          backendUrl +
          '/api/user/appointments',

          {
            headers: { token }
          }

        )

      setAppointments(
        data.appointments.reverse()
      )

    } catch (error) {

      console.log(error)

      toast.error(
        'Failed to load appointments'
      )

    } finally {

      setLoading(false)

    }
  }


  const cancelAppointment =
    async (appointmentId) => {

    if (
      !window.confirm(
        'Are you sure you want to cancel this appointment?'
      )
    ) {
      return
    }

    try {

      const { data } =
        await axios.post(

          backendUrl +
          '/api/user/cancel-appointment',

          { appointmentId },

          {
            headers: { token }
          }

        )

      if (data.success) {

        toast.success(
          'Appointment cancelled successfully'
        )

        getUserAppointments()

      } else {

        toast.error(data.message)

      }

    } catch (error) {

      console.log(error)

      toast.error(
        'Failed to cancel appointment'
      )

    }
  }


  const getStatusBadge = (
    item
  ) => {

    if (item.cancelled) {

      return (

        <span className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm font-medium">

          Cancelled

        </span>

      )

    }

    if (item.isCompleted) {

      return (

        <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">

          Completed

        </span>

      )

    }

    if (item.payment) {

      return (

        <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">

          Confirmed

        </span>

      )

    }

    return (

      <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm font-medium">

        Pending

      </span>

    )
  }



  useEffect(() => {

    if (token) {

      getUserAppointments()

    }

  }, [token])


  if (loading) {

    return (

      <div className='min-h-screen flex items-center justify-center'>

        <div className="text-center">

          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>

          <p className='text-gray-600 text-lg'>

            Loading your appointments...

          </p>

        </div>

      </div>

    )
  }


  return (

    <div className='min-h-screen py-8 fade-in'>

      {/* Header */}

      <div className='mb-8'>

        <h1 className='text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2'>

          My Appointments

        </h1>

        <p className='text-gray-600 text-lg'>

          Manage and track your healthcare appointments

        </p>

      </div>

      {/* No Appointments */}

      {appointments.length === 0 ? (

        <div className='text-center py-16 bg-white rounded-3xl shadow-lg border border-gray-100'>

          <h3 className='text-xl font-semibold text-gray-800 mb-2'>

            No appointments yet

          </h3>

          <p className='text-gray-600 mb-6'>

            Book your first appointment

          </p>

          <button

            onClick={() =>
              navigate('/doctors')
            }

            className='bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-3 rounded-xl font-semibold shadow-lg'

          >

            Find Doctors

          </button>

        </div>

      ) : (

        <div className='space-y-6'>

          {appointments.map((item, index) => (

            <div

              key={index}

              className='bg-white rounded-3xl shadow-lg border border-gray-100 p-6'

            >

              <div className='flex flex-col lg:flex-row gap-6'>

                {/* Doctor Image */}

                <div className='lg:w-1/4'>

                  <img

                    className='w-full h-48 object-cover rounded-2xl shadow-md'

                    src={item.docData.image}

                    alt={item.docData.name}

                  />

                </div>

                {/* Details */}

                <div className='lg:w-2/4 flex-1'>

                  <div className='flex flex-col sm:flex-row sm:items-start justify-between mb-4'>

                    <div>

                      <h3 className='text-2xl font-bold text-gray-800 mb-2'>

                        {item.docData.name}

                      </h3>

                      <p className='text-blue-600 font-semibold text-lg mb-3'>

                        {item.docData.speciality}

                      </p>

                    </div>

                    {getStatusBadge(item)}

                  </div>

                  {/* Date */}

                  <div className='mb-4 text-gray-600'>

                    <p>

                      <strong>Date:</strong>
                      {" "}
                      {slotDateFormat(item.slotDate)}

                    </p>

                    <p>

                      <strong>Time:</strong>
                      {" "}
                      {item.slotTime}

                    </p>

                    <p>

                      <strong>Fees:</strong>
                      {" "}
                      ₹{item.amount}

                    </p>

                  </div>

                </div>

                {/* Actions */}

                <div className='lg:w-1/4 flex flex-col gap-3'>

                  {/* Cancel */}

                  {!item.cancelled &&
                    !item.isCompleted && (

                    <button

                      onClick={() =>
                        cancelAppointment(
                          item._id
                        )
                      }

                      className='w-full bg-red-50 text-red-600 py-3 rounded-xl font-semibold border border-red-200'

                    >

                      Cancel Appointment

                    </button>

                  )}

                  {/* View Doctor */}

                  <button

                    onClick={() =>
                      navigate(
                        `/appointment/${item.docId}`
                      )
                    }

                    className='w-full bg-blue-50 text-blue-600 py-3 rounded-xl font-semibold border border-blue-200'

                  >

                    View Doctor

                  </button>

                  {/* Join Video Call */}

                  {item.isCompleted && (

                    <button

                      onClick={() =>
                        navigate(
                          `/video-consultation/${item._id}`
                        )
                      }

                      className='w-full bg-green-600 text-white py-3 rounded-xl font-semibold'

                    >

                      Join Video Call

                    </button>

                  )}

                  {/* Download Prescription */}

                  {item.hasPrescription && (

                    <a

                      href={`http://localhost:4000/api/prescriptions/download/${item.prescriptionId}`}

                      target="_blank"

                      rel="noreferrer"

                      className='w-full bg-indigo-600 text-white py-3 rounded-xl font-semibold text-center'

                    >

                      Download Prescription

                    </a>

                  )}

                  {/* Download Reports */}

                  {item.isCompleted && (

                    <button

                      onClick={() =>
                        navigate(
                          `/patient-reports`
                        )
                      }

                      className='w-full bg-purple-600 text-white py-3 rounded-xl font-semibold'

                    >

                      Download Reports

                    </button>

                  )}

                </div>

              </div>

            </div>

          ))}

        </div>

      )}

    </div>
  )
}

export default MyAppointments