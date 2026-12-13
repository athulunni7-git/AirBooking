import React, { useEffect, useState } from 'react'
import { getLiveFlights } from '../services/apicalls'
import './LiveFlights.css'

function LiveFlights() {

    const [flights, setFlights] = useState([])
    const [loading, setLoading] = useState(false)

    async function getAllLiveFlights() {

        try {

            setLoading(true)

            let res = await getLiveFlights()

            console.log(res.data)

            setFlights(res.data.aircraft)

        }
        catch (error) {

            console.log(error.response.message)

            alert("Unable to fetch live flight data")

        }
        finally {

            setLoading(false)

        }

    }

    useEffect(() => {
        getAllLiveFlights()
    }, [])

    return (

        <div className="lf-page">

            <div className="lf-container">

                {/* Header */}

                <div className="lf-header">

                    <div>
                        <span className="lf-label">AIRBOOKING LIVE SERVICES</span>

                        <h2>Live Flight Tracking</h2>

                        <p>Monitor aircraft currently operating in the tracked region.</p>
                    </div>

                    <button
                        className="lf-refresh-btn"
                        onClick={getAllLiveFlights}
                        disabled={loading}
                    >
                        {loading ? "Refreshing..." : "↻ Refresh Flights"}
                    </button>

                </div>


                {/* Flight Statistics */}

                <div className="lf-summary">

                    <div className="lf-summary-card">

                        <div className="lf-summary-icon">✈</div>

                        <div>
                            <span>Tracked Aircraft</span>
                            <h3>{flights.length}</h3>
                        </div>

                    </div>

                    <div className="lf-summary-card">

                        <div className="lf-summary-icon lf-ground-icon">●</div>

                        <div>
                            <span>On Ground</span>
                            <h3>
                                {flights.filter(flight => flight.on_ground).length}
                            </h3>
                        </div>

                    </div>

                    <div className="lf-summary-card">

                        <div className="lf-summary-icon lf-air-icon">▲</div>

                        <div>
                            <span>Airborne</span>
                            <h3>
                                {flights.filter(flight => !flight.on_ground).length}
                            </h3>
                        </div>

                    </div>

                </div>


                {/* Aircraft Table */}

                <div className="lf-card">

                    <div className="lf-card-header">

                        <div>
                            <h5>Aircraft Overview</h5>
                            <p>Live aircraft position and movement information.</p>
                        </div>

                        <span className="lf-live-badge">
                            <span className="lf-live-dot"></span>
                            LIVE DATA
                        </span>

                    </div>


                    <div className="table-responsive">

                        <table className="lf-table">

                            <thead>

                                <tr>
                                    <th>Callsign</th>
                                    <th>Country</th>
                                    <th>Latitude</th>
                                    <th>Longitude</th>
                                    <th>Altitude (m)</th>
                                    <th>Speed (m/s)</th>
                                    <th>Status</th>
                                </tr>

                            </thead>


                            <tbody>

                                {loading ? (

                                    <tr>
                                        <td colSpan="7" className="lf-message">
                                            Fetching live aircraft...
                                        </td>
                                    </tr>

                                ) : flights.length === 0 ? (

                                    <tr>
                                        <td colSpan="7" className="lf-message">
                                            No aircraft found.
                                        </td>
                                    </tr>

                                ) : (

                                    flights.map((flight, index) => (

                                        <tr key={flight.icao24 || index}>

                                            <td className="lf-callsign">
                                                {flight.callsign}
                                            </td>

                                            <td>{flight.country}</td>

                                            <td>{flight.latitude}</td>

                                            <td>{flight.longitude}</td>

                                            <td>
                                                {flight.altitude ?? "N/A"}
                                            </td>

                                            <td>
                                                {flight.velocity ?? "N/A"}
                                            </td>

                                            <td>

                                                {flight.on_ground ? (

                                                    <span className="lf-ground-badge">
                                                        On Ground
                                                    </span>

                                                ) : (

                                                    <span className="lf-airborne-badge">
                                                        Airborne
                                                    </span>

                                                )}

                                            </td>

                                        </tr>

                                    ))

                                )}

                            </tbody>

                        </table>

                    </div>

                </div>

                <p className="lf-footer-note">
                    Aircraft positions and movement details are provided by the live tracking service.
                </p>

            </div>

        </div>

    )

}

export default LiveFlights