import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { GetAllFlights, SearchFlight } from '../services/apicalls';
import './Flights.css'

function Flights() {

  const [flights, setflights] = useState([])
  const [searchData, setSearchData] = useState({"source":"","destination":""})
  const [message, setMessage] = useState("");

  const navigate = useNavigate()

  async function loadFlight() {
    let res = await GetAllFlights()
    setflights(res.data)
  }

  async function handleSearch() {

    try {
      let res = await SearchFlight(searchData.source, searchData.destination);
      console.log(res)
      setflights(res.data)

      if (res.data.length == 0) {
        setMessage("No flights available for this route at the moment.");
      }
      else {
        setMessage("")
      }
    }
    catch (error) {
      setMessage("Something went wrong.");
    }

  }

  function HandleBooking(i) {
    navigate(`/book-flight/${i}`)
  }

  useEffect(() => { loadFlight() }, []);

  return (

    <div className="flights-page">

      <div className="flights-container">

        <div className="flights-heading">
          <span className="flights-subtitle">YOUR JOURNEY STARTS HERE</span>
          <h2>Find Your Next Flight</h2>
          <p>Explore available flights and make your next journey memorable.</p>
        </div>

        <div className="flight-search-box">

          <div className="search-field">
            <label>Departure City</label>
            <input
              type="text"
              placeholder="Enter source city"
              value={searchData.source}
              onChange={(e) => setSearchData({...searchData, source: e.target.value})}
            />
          </div>

          <div className="search-field">
            <label>Destination City</label>
            <input
              type="text"
              placeholder="Enter destination city"
              value={searchData.destination}
              onChange={(e) => setSearchData({...searchData, destination: e.target.value})}
            />
          </div>

          <button className="flight-search-btn" onClick={handleSearch}>
            Search Flights →
          </button>

        </div>

        {
          message &&
          <div className="flight-message">
            {message}
          </div>
        }

        <div className="available-heading">
          <div>
            <h3>Available Flights</h3>
            <p>Choose the perfect flight for your journey.</p>
          </div>

          <span className="flight-count">{flights.length} Flights</span>
        </div>

        <div className="row">

          {
            flights.map((flight) => (

              <div className="col-md-4 mb-4" key={flight.id}>

                <div className="flight-card">

                  <div className="flight-card-top">
                    <span className="flight-label">FLIGHT</span>
                    <span className="flight-number">{flight.flight_number}</span>
                  </div>

                  <div className="flight-route">

                    <div>
                      <span className="route-label">FROM</span>
                      <h4>{flight.source}</h4>
                    </div>

                    <span className="route-arrow">✈</span>

                    <div className="destination">
                      <span className="route-label">TO</span>
                      <h4>{flight.destination}</h4>
                    </div>

                  </div>

                  <div className="flight-details">

                    <div>
                      <span>Ticket Price</span>
                      <strong>₹ {flight.price}</strong>
                    </div>

                    <div>
                      <span>Available Seats</span>
                      <strong>{flight.seats_available}</strong>
                    </div>

                  </div>

                  <div className="flight-card-bottom">

                    <span className="flight-status">
                      {flight.status}
                    </span>

                    <button
                      className="book-flight-btn"
                      onClick={() => HandleBooking(flight.id)}
                    >
                      Book Flight →
                    </button>

                  </div>

                </div>

              </div>

            ))

          }

        </div>

      </div>

    </div>
  );
}

export default Flights