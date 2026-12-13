import React, { useEffect, useState } from 'react'
import { approveUser, getPendingUsers, rejectUser } from '../../services/apicalls'
import './PendingUser.css'

function PendingUser() {

    const [users, setUsers] = useState([])

    async function getAllPendingUsers() {

        let res = await getPendingUsers()
        setUsers(res.data)

    }

    async function handleApproval(id) {

        let res = await approveUser(id)
        console.log(res.data)

        if (res.status == 200) {
            await getAllPendingUsers()
        }
        else {
            alert("something wrong")
        }

    }

    async function handleReject(id) {

        let res = await rejectUser(id)

        if (res.status == 200) {
            await getAllPendingUsers()
        }
        else {
            alert("something wrong")
        }

    }

    useEffect(() => { getAllPendingUsers() }, [])

    return (

        <div className="pending-page">

            <div className="pending-container">

                {/* Page Header */}

                <div className="pending-header">

                    <div>
                        <span className="pending-subtitle">USER MANAGEMENT</span>
                        <h2>Pending Users</h2>
                        <p>Review and manage new user registration requests.</p>
                    </div>

                    <div className="pending-count-box">
                        <span>Pending Requests</span>
                        <h3>{users.length}</h3>
                    </div>

                </div>

                {/* Users Section */}

                <div className="pending-section">

                    <div className="pending-section-heading">
                        <div>
                            <h3>Registration Requests</h3>
                            <p>Approve or reject users who have registered on AirBooking.</p>
                        </div>

                        <span className="pending-total">
                            {users.length} Requests
                        </span>
                    </div>

                    <div className="row">

                        {users.map((user) => (

                            <div className="col-md-6 col-lg-4 mb-4" key={user.id}>

                                <div className="pending-user-card">

                                    <div className="pending-user-top">

                                        <div className="pending-user-avatar">
                                            {user.username?.charAt(0)?.toUpperCase()}
                                        </div>

                                        <span className="pending-badge">
                                            Pending
                                        </span>

                                    </div>

                                    <div className="pending-user-info">

                                        <h4>{user.username}</h4>

                                        <p>{user.email}</p>

                                    </div>

                                    <div className="pending-user-divider"></div>

                                    <div className="pending-user-actions">

                                        <button
                                            className="approve-btn"
                                            onClick={() => handleApproval(user.id)}
                                        >
                                            ✓ Approve
                                        </button>

                                        <button
                                            className="reject-btn"
                                            onClick={() => handleReject(user.id)}
                                        >
                                            ✕ Reject
                                        </button>

                                    </div>

                                </div>

                            </div>

                        ))}

                    </div>

                    {users.length === 0 && (

                        <div className="pending-empty">

                            <div className="empty-icon">✓</div>

                            <h3>All Caught Up!</h3>

                            <p>
                                There are no pending user registrations at the moment.
                            </p>

                        </div>

                    )}

                </div>

            </div>

        </div>

    )
}

export default PendingUser