import React, { useEffect, useState } from 'react'
import { getAdminFlight, editFlight } from '../../services/apicalls'
import { useNavigate, useParams } from 'react-router-dom'
import './EditFlight.css'

function EditFlight() {

    const { id } = useParams()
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

    async function getFlightDetails() {
        try {
            let res = await getAdminFlight(id)

            console.log(res.data)

            setFlight({
                ...res.data,
                departure_time: res.data.departure_time.slice(0, 16),
                arrival_time: res.data.arrival_time.slice(0, 16)
            })
        }
        catch (error) {
            console.log(error)
        }
    }

    function handleChange(e) {
        setFlight({
            ...flight,
            [e.target.name]: e.target.value
        })
    }

    async function handleSubmit(e) {
        e.preventDefault()

        try {
            let res = await editFlight(id, flight)

            console.log(res.data)

            if (res.status === 200) {
                alert("Flight Updated Successfully")
                navigate('/admin/flightmanagement')
            }
        }
        catch (error) {
            console.log(error.response?.data)
            alert("Unable to update flight")
        }
    }

    useEffect(() => {
        getFlightDetails()
    }, [id])

    return (

        <div className="ef-page">

            <div className="ef-container">

                <div className="ef-header">

                    <span className="ef-label">AIRBOOKING ADMIN</span>

                    <h2>Edit Flight Details</h2>

                    <p>Update flight information and manage your flight schedule.</p>

                </div>


                <form className="ef-card" onSubmit={handleSubmit}>

                    <div className="ef-card-header">

                        <div>
                            <h5>Flight Information</h5>
                            <p>Modify the details below to update this flight.</p>
                        </div>

                        <span className="ef-flight-id">Flight #{id}</span>

                    </div>


                    <div className="ef-form-body">

                        <div className="ef-section-title">
                            Basic Information
                        </div>

                        <div className="ef-form-grid">

                            <div className="ef-field">
                                <label>Flight Number</label>
                                <input
                                    type="text"
                                    name="flight_number"
                                    value={flight.flight_number}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="ef-field">
                                <label>Ticket Price (₹)</label>
                                <input
                                    type="number"
                                    name="price"
                                    value={flight.price}
                                    onChange={handleChange}
                                    min="0.01"
                                    step="0.01"
                                    required
                                />
                            </div>

                            <div className="ef-field">
                                <label>Source</label>
                                <input
                                    type="text"
                                    name="source"
                                    value={flight.source}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="ef-field">
                                <label>Destination</label>
                                <input
                                    type="text"
                                    name="destination"
                                    value={flight.destination}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                        </div>


                        <div className="ef-section-title">
                            Flight Schedule
                        </div>

                        <div className="ef-form-grid">

                            <div className="ef-field">
                                <label>Departure Date & Time</label>
                                <input
                                    type="datetime-local"
                                    name="departure_time"
                                    value={flight.departure_time}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="ef-field">
                                <label>Arrival Date & Time</label>
                                <input
                                    type="datetime-local"
                                    name="arrival_time"
                                    value={flight.arrival_time}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="ef-field">
                                <label>Available Seats</label>
                                <input
                                    type="number"
                                    name="seats_available"
                                    value={flight.seats_available}
                                    onChange={handleChange}
                                    min="0"
                                    required
                                />
                            </div>

                            <div className="ef-field">
                                <label>Flight Status</label>
                                <select
                                    name="status"
                                    value={flight.status}
                                    onChange={handleChange}
                                >
                                    <option value="On Time">On Time</option>
                                    <option value="Delayed">Delayed</option>
                                    <option value="Cancelled">Cancelled</option>
                                </select>
                            </div>

                        </div>

                    </div>


                    <div className="ef-footer">

                        <button
                            type="button"
                            className="ef-cancel-btn"
                            onClick={() => navigate('/admin/flightmanagement')}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="ef-update-btn"
                        >
                            Update Flight
                        </button>

                    </div>

                </form>

            </div>

        </div>

    )
}

export default EditFlight