import { Link } from 'react-router-dom'
import './Home.css'

function Home() {

    const isLoggedIn = Boolean(localStorage.getItem('access'))

    const destinations = [
        {
            name: "Paris",
            country: "France",
            image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=700"
        },
        {
            name: "Dubai",
            country: "United Arab Emirates",
            image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=700"
        },
        {
            name: "Tokyo",
            country: "Japan",
            image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=700"
        },
        {
            name: "London",
            country: "United Kingdom",
            image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=700"
        }
    ]

    return (

        <main className="air-home">

            {/* HERO SECTION */}

            <section className="air-hero">

                <div className="air-hero__content">

                    <span className="air-eyebrow">
                        DISCOVER MORE. TRAVEL FURTHER.
                    </span>

                    <h1>
                        Your next journey
                        <br />
                        <span>starts here.</span>
                    </h1>

                    <p>
                        Discover amazing destinations, find the right flights
                        and make every journey memorable with AirBooking.
                    </p>

                    <div className="air-hero__buttons">

                        <Link
                            to={isLoggedIn ? "/flights/" : "/register"}
                            className="air-btn air-btn--primary"
                        >
                            Explore Flights <span>→</span>
                        </Link>

                        <Link
                            to={isLoggedIn ? "/mytrips" : "/login"}
                            className="air-btn air-btn--outline"
                        >
                            {isLoggedIn ? "My Trips" : "Sign In"}
                        </Link>

                    </div>

                    <div className="air-hero__bottom">

                        <span>✦ Easy Booking</span>
                        <span>✦ Explore Destinations</span>
                        <span>✦ Manage Your Trips</span>

                    </div>

                </div>

                <div className="air-hero__image">

                    <div className="air-image-overlay"></div>

                    <div className="air-hero__floating-card">

                        <span className="air-floating-icon">✈</span>

                        <div>
                            <small>YOUR NEXT ADVENTURE</small>
                            <strong>Take the scenic route.</strong>
                        </div>

                    </div>

                </div>

            </section>


            {/* BENEFITS SECTION */}

            <section className="air-benefits">

                <div className="air-benefit">

                    <div className="air-benefit__icon">✈</div>

                    <div>
                        <h4>Find Your Flight</h4>
                        <p>Explore available routes</p>
                    </div>

                </div>


                <div className="air-benefit">

                    <div className="air-benefit__icon">✓</div>

                    <div>
                        <h4>Easy Booking</h4>
                        <p>Simple booking experience</p>
                    </div>

                </div>


                <div className="air-benefit">

                    <div className="air-benefit__icon">▣</div>

                    <div>
                        <h4>Manage Trips</h4>
                        <p>All bookings in one place</p>
                    </div>

                </div>


                <div className="air-benefit">

                    <div className="air-benefit__icon">◎</div>

                    <div>
                        <h4>Live Tracking</h4>
                        <p>Explore aircraft information</p>
                    </div>

                </div>

            </section>


            {/* DESTINATIONS */}

            <section className="air-destinations">

                <div className="air-section-heading">

                    <div>

                        <span className="air-section-label">
                            EXPLORE THE WORLD
                        </span>

                        <h2>
                            Find your next destination.
                        </h2>

                        <p>
                            Get inspired by places worth discovering.
                        </p>

                    </div>

                    <Link
                        to={isLoggedIn ? "/flights/" : "/login"}
                        className="air-text-link"
                    >
                        Explore Flights →
                    </Link>

                </div>


                <div className="air-destination-grid">

                    {destinations.map((place, index) => (

                        <Link
                            to={isLoggedIn ? "/flights/" : "/login"}
                            className="air-destination"
                            key={place.name}
                        >

                            <img
                                src={place.image}
                                alt={`${place.name}, ${place.country}`}
                                loading="lazy"
                            />

                            <div className="air-destination__overlay">

                                <span>0{index + 1}</span>

                                <div>
                                    <h3>{place.name}</h3>
                                    <p>{place.country}</p>
                                </div>

                                <span className="air-destination__arrow">
                                    →
                                </span>

                            </div>

                        </Link>

                    ))}

                </div>

            </section>


            {/* HOW IT WORKS */}

            <section className="air-how">

                <div className="air-how__heading">

                    <span className="air-section-label">
                        TRAVEL MADE SIMPLE
                    </span>

                    <h2>
                        A better way to plan your journey.
                    </h2>

                </div>


                <div className="air-how__grid">

                    <div className="air-how-card">

                        <span className="air-how-number">01</span>

                        <div className="air-how-icon">⌕</div>

                        <h3>Search Flights</h3>

                        <p>
                            Explore available flights and select the
                            route that suits your travel plans.
                        </p>

                    </div>


                    <div className="air-how-card">

                        <span className="air-how-number">02</span>

                        <div className="air-how-icon">▣</div>

                        <h3>Book Your Ticket</h3>

                        <p>
                            Choose your flight, reserve your seats
                            and complete your booking.
                        </p>

                    </div>


                    <div className="air-how-card">

                        <span className="air-how-number">03</span>

                        <div className="air-how-icon">◎</div>

                        <h3>Enjoy Your Journey</h3>

                        <p>
                            Access your trips and explore live
                            aircraft tracking information.
                        </p>

                    </div>

                </div>

            </section>


            {/* CALL TO ACTION */}

            <section className="air-cta">

                <div>

                    <span className="air-section-label">
                        THE WORLD IS WAITING
                    </span>

                    <h2>
                        Ready to go somewhere?
                    </h2>

                    <p>
                        Start planning your next journey with AirBooking.
                    </p>

                </div>

                <Link
                    to={isLoggedIn ? "/flights/" : "/register"}
                    className="air-btn air-btn--cta"
                >
                    {isLoggedIn ? "Book a Flight" : "Get Started"}
                    <span>→</span>
                </Link>

            </section>


            {/* FOOTER */}

            <footer className="air-footer">

                <Link to="/" className="air-footer__brand">
                    AirBooking<span>.</span>
                </Link>

                <p>
                    Discover. Book. Travel.
                </p>

                <span>
                    © {new Date().getFullYear()} AirBooking. All rights reserved.
                </span>

            </footer>

        </main>

    )

}

export default Home