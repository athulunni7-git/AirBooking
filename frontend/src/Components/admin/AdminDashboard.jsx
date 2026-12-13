import React, { useEffect, useState } from 'react'
import './admin-dashboard.css'
import { adminDashboard } from '../../services/apicalls'
import { useNavigate } from 'react-router-dom'

function AdminDashboard() {

    const [stat, setStat] = useState({
        'admin': {"username": "", "email": ""},
        'total_users': "",
        'pending_users': "",
        'total_flights': "",
        'total_booking': ""
    })

    const navigate = useNavigate()

    async function dashboardstats() {
        let res = await adminDashboard()
        console.log(res)
        setStat(res.data)
    }

    console.log("statics", stat)

    function PendingUser() {
        navigate('/pending-users')
    }

    function flightManagement() {
        navigate('/admin/flightmanagement')
    }

    useEffect(() => { dashboardstats() }, [])

    return (

        <div className="admin-dashboard">

            <div className="admin-dashboard-container">

                {/* Welcome Header */}

                <div className="admin-welcome">

                    <div>
                        <span className="admin-subtitle">AIRBOOKING MANAGEMENT</span>

                        <h1>
                            Welcome back, {stat.admin?.username || "Admin"}!
                        </h1>

                        <p>
                            Here's what's happening with your flight booking platform.
                        </p>
                    </div>


                </div>

                {/* Statistics */}

                <div className="admin-section-title">
                    <div>
                        <h2>Platform Overview</h2>
                        <p>Monitor your platform performance.</p>
                    </div>
                </div>

                <div className="admin-stats-grid">

                    <div className="admin-stat-card">
                        <div className="admin-stat-top">
                            <div className="admin-stat-icon plum-icon">♙</div>
                            <span className="stat-tag">USERS</span>
                        </div>
                        <h3>{stat.total_users || 0}</h3>
                        <p>Total Registered Users</p>
                    </div>

                    <div className="admin-stat-card">
                        <div className="admin-stat-top">
                            <div className="admin-stat-icon coral-icon">◷</div>
                            <span className="stat-tag">PENDING</span>
                        </div>
                        <h3>{stat.pending_users || 0}</h3>
                        <p>Awaiting Approval</p>
                    </div>

                    <div className="admin-stat-card">
                        <div className="admin-stat-top">
                            <div className="admin-stat-icon gold-icon">✈</div>
                            <span className="stat-tag">FLIGHTS</span>
                        </div>
                        <h3>{stat.total_flights || 0}</h3>
                        <p>Available Flights</p>
                    </div>

                    <div className="admin-stat-card">
                        <div className="admin-stat-top">
                            <div className="admin-stat-icon sage-icon">▤</div>
                            <span className="stat-tag">BOOKINGS</span>
                        </div>
                        <h3>{stat.total_booking || 0}</h3>
                        <p>Total Bookings</p>
                    </div>

                </div>

                {/* Management */}

                <div className="admin-management-section">

                    <div className="admin-section-title">
                        <div>
                            <h2>Manage Your Platform</h2>
                            <p>Quick access to your administrative operations.</p>
                        </div>
                    </div>

                    <div className="admin-action-grid">

                        <div className="admin-action-card">

                            <div className="admin-action-top">
                                <div className="admin-action-icon coral-action">♙</div>
                                <span className="action-number">01</span>
                            </div>

                            <h3>User Management</h3>

                            <p>
                                Review new registrations, approve pending users
                                and manage platform access.
                            </p>

                            <div className="admin-action-footer">
                                <span>{stat.pending_users || 0} Pending Approvals</span>

                                <button onClick={PendingUser}>
                                    Manage Users <span>→</span>
                                </button>
                            </div>

                        </div>

                        <div className="admin-action-card">

                            <div className="admin-action-top">
                                <div className="admin-action-icon plum-action">✈</div>
                                <span className="action-number">02</span>
                            </div>

                            <h3>Flight Management</h3>

                            <p>
                                Add new flights, update flight information
                                and manage your flight operations.
                            </p>

                            <div className="admin-action-footer">
                                <span>{stat.total_flights || 0} Total Flights</span>

                                <button onClick={flightManagement}>
                                    Manage Flights <span>→</span>
                                </button>
                            </div>

                        </div>

                    </div>

                </div>

                {/* Admin Footer */}

                <div className="admin-dashboard-footer">
                    <div>
                        <strong>AirBooking</strong>
                        <span> | Administration Panel</span>
                    </div>

                    <p>Manage your platform with confidence.</p>
                </div>

            </div>

        </div>

    )

}

export default AdminDashboard