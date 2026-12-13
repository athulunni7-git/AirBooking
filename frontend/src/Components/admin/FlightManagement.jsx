import React, { useEffect, useState } from 'react'
import { deleteFlight, getAdminFlights, updateFlightStatus } from '../../services/apicalls'
import { useNavigate } from 'react-router-dom'
import './FlightManagement.css'

function FlightManagement() {

    const navigate = useNavigate()

    const [updatingId, setUpdatingId] = useState(null)
    const [flights, setFlight] = useState([])

    async function getAllFlight() {
        let res = await getAdminFlights()
        setFlight(res.data)
    }

    function handleAdd() {
        navigate("/admin/addflight")
    }

    async function handleStatusChange(id, newStatus) {

        try {
            setUpdatingId(id)

            let res = await updateFlightStatus(id, newStatus)

            console.log(res)

            setFlight(
                flights.map((flight) =>
                    flight.id === id
                        ? { ...flight, status: newStatus }
                        : flight
                )
            )

        }
        catch (error) {
            console.log(error)
            alert("Unable to update flight status")
        }
        finally {
            setUpdatingId(null)
        }
    }

    async function handleDelete(id) {

        let res = await deleteFlight(id)

        if (res.status == 204) {
            await getAllFlight()
        }
    }

    useEffect(() => {
        getAllFlight()
    }, [])

    return (
        <div className="fm-page">

            <div className="fm-container">

                {/* Header */}

                <div className="fm-header">

                    <div>
                        <span className="fm-label">AIRBOOKING ADMIN</span>
                        <h2>Flight Management</h2>
                        <p>Manage, update and monitor all available flights.</p>
                    </div>

                    <button className="fm-add-btn" onClick={handleAdd}>
                        + Add New Flight
                    </button>

                </div>


                {/* Flight Table */}

                <div className="fm-card">

                    <div className="fm-card-header">

                        <div>
                            <h5>All Flights</h5>
                            <p>Overview of registered flights</p>
                        </div>

                        <span className="fm-count">
                            {flights.length} Flights
                        </span>

                    </div>


                    <div className="table-responsive">

                        <table className="fm-table">

                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Flight Number</th>
                                    <th>Source</th>
                                    <th>Destination</th>
                                    <th>Price</th>
                                    <th>Seats</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>

                                {flights.map((flight) => (

                                    <tr key={flight.id}>

                                        <td className="fm-id">
                                            #{flight.id}
                                        </td>

                                        <td className="fm-flight-number">
                                            {flight.flight_number}
                                        </td>

                                        <td>{flight.source}</td>

                                        <td>{flight.destination}</td>

                                        <td className="fm-price">
                                            ₹{flight.price}
                                        </td>

                                        <td>
                                            {flight.seats_available}
                                        </td>

                                        <td>

                                            <select
                                                className={`fm-status-select ${flight.status === 'On Time'
                                                    ? 'status-ontime'
                                                    : flight.status === 'Delayed'
                                                        ? 'status-delayed'
                                                        : 'status-cancelled'
                                                    }`}
                                                value={flight.status}
                                                onChange={(e) => handleStatusChange(flight.id, e.target.value)}
                                                disabled={updatingId === flight.id}
                                            >

                                                <option value="On Time">On Time</option>
                                                <option value="Delayed">Delayed</option>
                                                <option value="Cancelled">Cancelled</option>

                                            </select>

                                            {updatingId === flight.id && (
                                                <small className="fm-updating">
                                                    Updating...
                                                </small>
                                            )}

                                        </td>

                                        <td>

                                            <div className="fm-actions">

                                                <button
                                                    className="fm-edit-btn"
                                                    onClick={() => navigate(`/admin/editflight/${flight.id}`)}
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    className="fm-delete-btn"
                                                    onClick={() => handleDelete(flight.id)}
                                                >
                                                    Delete
                                                </button>

                                            </div>

                                        </td>

                                    </tr>

                                ))}

                                {flights.length === 0 && (

                                    <tr>
                                        <td colSpan="8" className="fm-empty">
                                            No flights available.
                                        </td>
                                    </tr>

                                )}

                            </tbody>

                        </table>

                    </div>

                </div>

            </div>

        </div>
    )
}

export default FlightManagement