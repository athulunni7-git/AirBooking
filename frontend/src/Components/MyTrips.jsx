import React, { useEffect, useState } from 'react'
import { myTrips } from '../services/apicalls'
import './MyTrips.css'

function MyTrips() {

  const [trips, setTrips] = useState([])

  async function getMyTrips() {

    let res = await myTrips()
    console.log(res)
    setTrips(res.data)

  }

  useEffect(() => {
    getMyTrips()
  }, [])

  return (
    <div className="container py-5 mytrips-page">

      <div className="mb-5 mytrips-header">
        <h2 className="mytrip-heading">My Trips</h2>
        <p className="mytrip-subheading">
          View and manage your flight bookings
        </p>
      </div>

      {
        trips.map((trip) => (
          <div
            key={trip.id}
            className="trip-card-professional"
          >

            <div className="trip-top">

              <div>
                <h5 className="flight-no">
                  {trip.flight_number}
                </h5>

                <div className="route">
                  <span>{trip.source}</span>

                  <span className="route-line">✈</span>

                  <span>{trip.destination}</span>
                </div>
              </div>

              <div>
                <span
                  className={
                    trip.payment_status
                      ? "status-paid"
                      : "status-pending"
                  }
                >
                  {trip.payment_status ? "Paid" : "Pending"}
                </span>
              </div>

            </div>

            <div className="trip-divider"></div>

            <div className="trip-details">

              <div>
                <small>Seats</small>
                <p>{trip.seats_booked}</p>
              </div>

              <div>
                <small>Booking Date</small>
                <p>{trip.booking_date}</p>
              </div>

            </div>

          </div>
        ))
      }

    </div>
  )
}

export default MyTrips