import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { myTrips } from '../services/apicalls'
import './Userdashboard.css'

function UserDashboard() {

    const [bookings, setBookings] = useState([])
    const [loading, setLoading] = useState(true)

    async function getDashboardData() {

        try {

            let res = await myTrips()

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
        getDashboardData()
    }, [])


    const totalBookings = bookings.length

    const paidBookings = bookings.filter(
        (booking) => booking.payment_status === true
    ).length

    const pendingBookings = bookings.filter(
        (booking) => booking.payment_status === false
    ).length


    return (

        <main className="ud-page">

            <div className="ud-container">

                {/* PAGE HEADER */}

                <section className="ud-header">

                    <div>

                        <span className="ud-breadcrumb">
                            AIRBOOKING / USER PORTAL
                        </span>

                        <h1>My Dashboard</h1>

                        <p>
                            Welcome back! Here's an overview of your travel activity.
                        </p>

                    </div>

                    <Link to="/flights/" className="ud-primary-btn">
                        <span>+</span>
                        Book a Flight
                    </Link>

                </section>


                {/* STATISTICS */}

                <section className="ud-stats">

                    <div className="ud-stat-card">

                        <div className="ud-stat-info">

                            <span>Total Bookings</span>

                            <h2>
                                {loading ? "..." : totalBookings}
                            </h2>

                            <p>All reservations</p>

                        </div>

                        <div className="ud-stat-icon ud-icon-plum">
                            <svg viewBox="0 0 24 24" fill="none">
                                <rect x="4" y="5" width="16" height="15" rx="2" />
                                <path d="M8 3v4M16 3v4M4 10h16M8 14h3" />
                            </svg>
                        </div>

                    </div>


                    <div className="ud-stat-card">

                        <div className="ud-stat-info">

                            <span>Paid Bookings</span>

                            <h2>
                                {loading ? "..." : paidBookings}
                            </h2>

                            <p>Successfully paid</p>

                        </div>

                        <div className="ud-stat-icon ud-icon-green">
                            <svg viewBox="0 0 24 24" fill="none">
                                <circle cx="12" cy="12" r="9" />
                                <path d="m8 12 2.5 2.5L16 9" />
                            </svg>
                        </div>

                    </div>


                    <div className="ud-stat-card">

                        <div className="ud-stat-info">

                            <span>Pending Payments</span>

                            <h2>
                                {loading ? "..." : pendingBookings}
                            </h2>

                            <p>Awaiting payment</p>

                        </div>

                        <div className="ud-stat-icon ud-icon-gold">
                            <svg viewBox="0 0 24 24" fill="none">
                                <circle cx="12" cy="12" r="9" />
                                <path d="M12 7v5l3 2" />
                            </svg>
                        </div>

                    </div>

                </section>


                {/* QUICK ACCESS */}

                <section className="ud-quick-access">

                    <div className="ud-section-title">

                        <div>
                            <span>QUICK ACCESS</span>
                            <h2>Manage your travel</h2>
                        </div>

                    </div>


                    <div className="ud-action-grid">


                        <Link to="/flights/" className="ud-action-card">

                            <div className="ud-action-top">

                                <span className="ud-action-icon ud-action-coral">
                                    <svg viewBox="0 0 24 24" fill="none">
                                        <circle cx="10.8" cy="10.8" r="6.3" />
                                        <path d="m15.4 15.4 4.2 4.2" />
                                    </svg>
                                </span>

                                <span className="ud-action-arrow">↗</span>

                            </div>

                            <h3>Search Flights</h3>

                            <p>
                                Explore available flights and discover
                                your next destination.
                            </p>

                            <span className="ud-action-bottom">
                                Explore flights
                            </span>

                        </Link>


                        <Link to="/mytrips" className="ud-action-card">

                            <div className="ud-action-top">

                                <span className="ud-action-icon ud-action-gold">
                                    <svg viewBox="0 0 24 24" fill="none">
                                        <path d="M5 4h14v16H5z" />
                                        <path d="M9 8h6M9 12h6M9 16h3" />
                                    </svg>
                                </span>

                                <span className="ud-action-arrow">↗</span>

                            </div>

                            <h3>My Trips</h3>

                            <p>
                                Access your reservations and review
                                your booking information.
                            </p>

                            <span className="ud-action-bottom">
                                View bookings
                            </span>

                        </Link>


                        <Link to="/liveflights" className="ud-action-card">

                            <div className="ud-action-top">

                                <span className="ud-action-icon ud-action-sage">
                                    <svg viewBox="0 0 24 24" fill="none">
                                        <path d="M3 16 21 8l-8 13-2-6-8 1Z" />
                                        <path d="m11 15 4-4" />
                                    </svg>
                                </span>

                                <span className="ud-action-arrow">↗</span>

                            </div>

                            <h3>Live Flight Tracking</h3>

                            <p>
                                Explore live aircraft locations and
                                tracking information.
                            </p>

                            <span className="ud-action-bottom">
                                Track aircraft
                            </span>

                        </Link>


                    </div>

                </section>


                {/* RECENT BOOKINGS */}

                <section className="ud-bookings">

                    <div className="ud-bookings-heading">

                        <div>

                            <span>BOOKING ACTIVITY</span>

                            <h2>Recent Bookings</h2>

                            <p>
                                Your latest flight reservations.
                            </p>

                        </div>

                        <Link to="/mytrips" className="ud-view-all">
                            View all bookings →
                        </Link>

                    </div>


                    <div className="ud-table-wrapper">

                        <table className="ud-table">

                            <thead>

                                <tr>
                                    <th>BOOKING ID</th>
                                    <th>FLIGHT</th>
                                    <th>ROUTE</th>
                                    <th>SEATS</th>
                                    <th>PAYMENT</th>
                                    <th>BOOKING DATE</th>
                                </tr>

                            </thead>


                            <tbody>

                                {loading ? (

                                    <tr>
                                        <td colSpan="6" className="ud-empty">
                                            Loading your bookings...
                                        </td>
                                    </tr>

                                ) : bookings.length === 0 ? (

                                    <tr>

                                        <td colSpan="6" className="ud-empty">

                                            <div className="ud-empty-content">

                                                <div className="ud-empty-icon">
                                                    ✈
                                                </div>

                                                <h3>No bookings yet</h3>

                                                <p>
                                                    You haven't made any reservations.
                                                    Start planning your next journey.
                                                </p>

                                                <Link to="/flights/" className="ud-empty-btn">
                                                    Explore Flights →
                                                </Link>

                                            </div>

                                        </td>

                                    </tr>

                                ) : (

                                    [...bookings]
                                        .sort((a, b) =>
                                            new Date(b.booking_date) -
                                            new Date(a.booking_date)
                                        )
                                        .slice(0, 5)
                                        .map((booking) => (

                                            <tr key={booking.id}>

                                                <td>
                                                    <span className="ud-booking-id">
                                                        #{booking.id}
                                                    </span>
                                                </td>

                                                <td>
                                                    <strong className="ud-flight">
                                                        {booking.flight_number}
                                                    </strong>
                                                </td>

                                                <td>

                                                    <div className="ud-route">
                                                        {booking.source}
                                                        <span>→</span>
                                                        {booking.destination}
                                                    </div>

                                                </td>

                                                <td>
                                                    {booking.seats_booked}
                                                </td>

                                                <td>

                                                    {booking.payment_status ? (

                                                        <span className="ud-status ud-status-paid">
                                                            <span></span>
                                                            Paid
                                                        </span>

                                                    ) : (

                                                        <span className="ud-status ud-status-pending">
                                                            <span></span>
                                                            Pending
                                                        </span>

                                                    )}

                                                </td>

                                                <td>
                                                    {new Date(
                                                        booking.booking_date
                                                    ).toLocaleDateString()}
                                                </td>

                                            </tr>

                                        ))

                                )}

                            </tbody>

                        </table>

                    </div>


                    {!loading && bookings.length > 0 && (

                        <div className="ud-table-footer">

                            Showing {Math.min(bookings.length, 5)} of {totalBookings} bookings

                            <Link to="/mytrips">
                                Manage bookings →
                            </Link>

                        </div>

                    )}

                </section>


            </div>

        </main>

    )

}

export default UserDashboard