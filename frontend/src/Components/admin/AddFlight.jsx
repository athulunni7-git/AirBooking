import React, { useState } from 'react'
import { createFlight } from '../../services/apicalls'
import { useNavigate } from 'react-router-dom'
import './AddFlight.css'

function AddFlight() {

    const navigate = useNavigate()

    const [flight, setFlight] = useState({

        flight_number: "",
        source: "",
        destination: "",
        departure_time: "",
        arrival_time: "",
        price: "",
        seats_available: "",
        status: "On Time"

    })

    async function handleSubmit(event) {

        event.preventDefault()

        let res = await createFlight(flight)

        if (res.status == 201) {
            navigate('/admin/flightmanagement')
        }
    }

    return (

        <div className="af-page">

            <div className="af-container">

                {/* Header */}

                <div className="af-header">

                    <span className="af-label">AIRBOOKING ADMIN</span>

                    <h2>Add New Flight</h2>

                    <p>Add a new flight by entering its details below.</p>

                </div>


                {/* Form Card */}

                <div className="af-card">

                    <div className="af-card-header">

                        <div>
                            <h5>Flight Information</h5>
                            <p>Enter the required flight details.</p>
                        </div>

                        <span className="af-badge">New Flight</span>

                    </div>


                    <form onSubmit={handleSubmit}>

                        <div className="af-form-body">

                            {/* Basic Information */}

                            <div className="af-section-title">
                                Basic Information
                            </div>

                            <div className="af-form-grid">

                                <div className="af-field">
                                    <label>Flight Number</label>

                                    <input
                                        type="text"
                                        name="flight_number"
                                        placeholder="Example: AI-101"
                                        onChange={(e) => setFlight({ ...flight, flight_number: e.target.value })}
                                        required
                                    />
                                </div>


                                <div className="af-field">
                                    <label>Ticket Price (₹)</label>

                                    <input
                                        type="number"
                                        name="price"
                                        placeholder="Enter ticket price"
                                        value={flight.price}
                                        onChange={(e) => setFlight({ ...flight, price: e.target.value })}
                                        min="0.01"
                                        step="0.01"
                                        required
                                    />
                                </div>


                                <div className="af-field">
                                    <label>Source</label>

                                    <input
                                        type="text"
                                        name="source"
                                        placeholder="Enter departure location"
                                        value={flight.source}
                                        onChange={(e) => setFlight({ ...flight, source: e.target.value })}
                                        required
                                    />
                                </div>


                                <div className="af-field">
                                    <label>Destination</label>

                                    <input
                                        type="text"
                                        name="destination"
                                        placeholder="Enter destination"
                                        value={flight.destination}
                                        onChange={(e) => setFlight({ ...flight, destination: e.target.value })}
                                        required
                                    />
                                </div>

                            </div>


                            {/* Schedule */}

                            <div className="af-section-title">
                                Flight Schedule
                            </div>

                            <div className="af-form-grid">

                                <div className="af-field">
                                    <label>Departure Date & Time</label>

                                    <input
                                        type="datetime-local"
                                        name="departure_time"
                                        value={flight.departure_time}
                                        onChange={(e) => setFlight({ ...flight, departure_time: e.target.value })}
                                        required
                                    />
                                </div>


                                <div className="af-field">
                                    <label>Arrival Date & Time</label>

                                    <input
                                        type="datetime-local"
                                        name="arrival_time"
                                        value={flight.arrival_time}
                                        onChange={(e) => setFlight({ ...flight, arrival_time: e.target.value })}
                                        required
                                    />
                                </div>


                                <div className="af-field">
                                    <label>Available Seats</label>

                                    <input
                                        type="number"
                                        name="seats_available"
                                        placeholder="Enter available seats"
                                        value={flight.seats_available}
                                        onChange={(e) => setFlight({ ...flight, seats_available: e.target.value })}
                                        min="0"
                                        required
                                    />
                                </div>


                                <div className="af-field">
                                    <label>Flight Status</label>

                                    <select
                                        name="status"
                                        value={flight.status}
                                        onChange={(e) => setFlight({ ...flight, status: e.target.value })}
                                    >

                                        <option value="On Time">On Time</option>
                                        <option value="Delayed">Delayed</option>
                                        <option value="Cancelled">Cancelled</option>

                                    </select>
                                </div>

                            </div>

                        </div>


                        {/* Buttons */}

                        <div className="af-footer">

                            <button
                                type="button"
                                className="af-cancel-btn"
                                onClick={() => navigate('/admin/flightmanagement')}
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                className="af-submit-btn"
                            >
                                Add Flight
                            </button>

                        </div>

                    </form>

                </div>

            </div>

        </div>

    )

}

export default AddFlight