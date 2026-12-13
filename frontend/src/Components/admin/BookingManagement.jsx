import React, { useEffect, useState } from 'react'
import { getAdminBookings } from '../../services/apicalls'
import './BookingManagement.css'

function BookingManagement() {

    const [bookings, setBookings] = useState([])
    const [loading, setLoading] = useState(true)

    async function getAllBookings() {

        try {

            let res = await getAdminBookings()

            console.log(res.data)

            setBookings(res.data)

        }
        catch (error) {

            console.log(error)

        }
        finally {

            setLoading(false)

        }

    }

    useEffect(() => {
        getAllBookings()
    }, [])

    return (

        <div className="bm-page">

            <div className="bm-container">

                {/* Header */}

                <div className="bm-header">

                    <div>
                        <span className="bm-label">AIRBOOKING ADMIN</span>

                        <h2>Booking Management</h2>

                        <p>View and monitor all customer bookings.</p>
                    </div>

                    <div className="bm-total-box">
                        <span>Total Bookings</span>
                        <h3>{bookings.length}</h3>
                    </div>

                </div>


                {/* Booking Table */}

                <div className="bm-card">

                    <div className="bm-card-header">

                        <div>
                            <h5>All Bookings</h5>
                            <p>Overview of customer flight reservations.</p>
                        </div>

                        <span className="bm-count">
                            {bookings.length} Records
                        </span>

                    </div>


                    <div className="table-responsive">

                        <table className="bm-table">

                            <thead>

                                <tr>
                                    <th>Booking ID</th>
                                    <th>Passenger</th>
                                    <th>Email</th>
                                    <th>Flight</th>
                                    <th>Route</th>
                                    <th>Seats</th>
                                    <th>Price</th>
                                    <th>Payment</th>
                                    <th>Booking Date</th>
                                </tr>

                            </thead>


                            <tbody>

                                {loading ? (

                                    <tr>
                                        <td colSpan="9" className="bm-message">
                                            Loading bookings...
                                        </td>
                                    </tr>

                                ) : bookings.length === 0 ? (

                                    <tr>
                                        <td colSpan="9" className="bm-message">
                                            No bookings found.
                                        </td>
                                    </tr>

                                ) : (

                                    bookings.map((booking) => (

                                        <tr key={booking.id}>

                                            <td className="bm-id">
                                                #{booking.id}
                                            </td>

                                            <td className="bm-passenger">
                                                {booking.username}
                                            </td>

                                            <td className="bm-email">
                                                {booking.email}
                                            </td>

                                            <td className="bm-flight">
                                                {booking.flight_number}
                                            </td>

                                            <td className="bm-route">
                                                {booking.source}
                                                <span> → </span>
                                                {booking.destination}
                                            </td>

                                            <td>
                                                {booking.seats_booked}
                                            </td>

                                            <td className="bm-price">
                                                ₹{booking.price}
                                            </td>

                                            <td>

                                                {booking.payment_status ? (

                                                    <span className="bm-payment-paid">
                                                        Paid
                                                    </span>

                                                ) : (

                                                    <span className="bm-payment-pending">
                                                        Pending
                                                    </span>

                                                )}

                                            </td>

                                            <td className="bm-date">
                                                {new Date(booking.booking_date).toLocaleDateString()}
                                            </td>

                                        </tr>

                                    ))

                                )}

                            </tbody>

                        </table>

                    </div>

                </div>

            </div>

        </div>

    )

}

export default BookingManagement