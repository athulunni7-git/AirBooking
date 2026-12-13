import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from "react-router-dom";
import { createBooking, getFlight } from '../services/apicalls';
import './BookFlight.css'

function BookFlight() {

  const {id} = useParams();
  const [data,setData] = useState({"seats_booked":""})
  const [flight , setflight] = useState(null)
  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();
    const bookingData = {'flight':id,seats_booked:Number(data.seats_booked),payment_status:true};

    try{
      let res = await createBooking(bookingData);
      console.log(res)
      alert("Booking Successful")

      navigate('/mytrips/')
    }
    catch(error){
      alert(error.response.data)}
  }

  async function loadFlight() {

    let res = await getFlight(id);
    setflight(res.data)
    console.log(res)
  }

  useEffect(()=>{loadFlight()},[]);

  return (

    <div className="booking-page">

      <div className="booking-container">

        <div className="booking-heading">
          <span>COMPLETE YOUR JOURNEY</span>
          <h2>Book Your Flight</h2>
          <p>Just a few steps away from your next destination.</p>
        </div>

        <div className="row g-4">

          <div className="col-lg-7">

            {
              flight &&

              <div className="booking-flight-card">

                <div className="booking-card-header">
                  <div>
                    <span className="booking-label">YOUR SELECTED FLIGHT</span>
                    <h3>{flight.flight_number}</h3>
                  </div>

                  <span className="booking-status">{flight.status}</span>
                </div>

                <div className="booking-route">

                  <div>
                    <span>FROM</span>
                    <h4>{flight.source}</h4>
                  </div>

                  <div className="booking-plane">✈</div>

                  <div className="booking-destination">
                    <span>TO</span>
                    <h4>{flight.destination}</h4>
                  </div>

                </div>

                <div className="booking-info">

                  <div>
                    <span>Ticket Price</span>
                    <strong>₹ {flight.price}</strong>
                  </div>

                  <div>
                    <span>Available Seats</span>
                    <strong>{flight.seats_available}</strong>
                  </div>

                </div>

              </div>

            }

          </div>

          <div className="col-lg-5">

            <div className="booking-form-card">

              <div className="booking-form-heading">
                <h3>Booking Details</h3>
                <p>Enter the number of seats you want to book.</p>
              </div>

              <form onSubmit={handleSubmit}>

                <div className="booking-input-group">

                  <label>Number of Seats</label>

                  <input
                    type="number"
                    placeholder="Enter number of seats"
                    value={data.seats_booked}
                    onChange={(e) =>setData({...data,seats_booked:e.target.value})}
                    required
                  />

                </div>

                <div className="booking-payment-info">
                  <span>Payment Status</span>
                  <strong>Confirmed</strong>
                </div>

                <button className="confirm-booking-btn" type="submit">
                  Confirm Booking →
                </button>

              </form>

            </div>

          </div>

        </div>

      </div>

    </div>
  )
}

export default BookFlight