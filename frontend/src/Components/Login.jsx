import React, { useState } from 'react'
import { LoginUser } from '../services/apicalls';
import { useNavigate } from 'react-router-dom';
import './Login.css'

function Login() {
  
    const [data,setData] = useState({'username':'','password':''})
    const navigate = useNavigate()
    const [message,setMessage] =useState("")

    async function handleSubmit(event) {
        event.preventDefault();

        console.log(data)

        try {
            let res = await LoginUser(data)
            console.log(res)

            localStorage.setItem("access",res.data.access)
            localStorage.setItem("refresh",res.data.refresh)
            localStorage.setItem("is_admin", res.data.is_admin);

            if (res.data.is_admin){
                navigate("/admin-dashboard")
            }

            else{
                navigate("/user-dashboard")
            }
        }

        catch(error){
            setMessage(error.response.data.message)
        }
    }

    return (

        <div className="login-page">

            <div className="login-container">

                {/* LEFT VISUAL SECTION */}

                <div className="login-visual">

                    <div className="login-visual__content">

                        <span className="login-eyebrow">
                            ✦ WELCOME TO AIRBOOKING
                        </span>

                        <h1>
                            Your journey
                            <br />
                            continues <span>here.</span>
                        </h1>

                        <p>
                            Sign in to explore destinations, manage your
                            bookings and keep your travel plans organised
                            in one convenient place.
                        </p>

                        <div className="login-visual__image">

                            <div className="login-visual__caption">

                                <span>EVERY JOURNEY MATTERS</span>

                                <h3>Make your next move.</h3>

                            </div>

                        </div>

                        <div className="login-visual__footer">
                            Discover. Book. Travel.
                        </div>

                    </div>

                </div>


                {/* RIGHT LOGIN FORM */}

                <div className="login-form-section">

                    <form
                        className="login-form"
                        onSubmit={handleSubmit}
                    >

                        <div className="login-form__heading">

                            <span className="login-label">
                                WELCOME BACK
                            </span>

                            <h2>Sign in to AirBooking</h2>

                            <p>
                                Enter your account details to continue
                                your journey.
                            </p>

                        </div>


                        {/* USERNAME */}

                        <div className="login-field">

                            <label htmlFor="username">
                                Username
                            </label>

                            <input
                                id="username"
                                name="username"
                                type="text"
                                placeholder="Enter your username"
                                onChange={(e)=>setData({...data,username:e.target.value})}
                                autoComplete="username"
                                required
                            />

                        </div>


                        {/* PASSWORD */}

                        <div className="login-field">

                            <label htmlFor="password">
                                Password
                            </label>

                            <input
                                id="password"
                                name="password"
                                type="password"
                                placeholder="Enter your password"
                                onChange={(e)=>setData({...data,password:e.target.value})}
                                autoComplete="current-password"
                                required
                            />

                        </div>


                        {/* LOGIN BUTTON */}

                        <button
                            type="submit"
                            className="login-submit"
                        >
                            Sign In
                            <span>→</span>
                        </button>


                        {/* ERROR MESSAGE */}

                        {
                            message &&
                            <div className="login-message">
                                {message}
                            </div>
                        }


                        <div className="login-divider">
                            <span>New to AirBooking?</span>
                        </div>


                        <button
                            type="button"
                            className="login-register"
                            onClick={() => navigate("/register")}
                        >
                            Create an Account
                        </button>


                        <p className="login-terms">
                            Your next destination is just a few steps away.
                        </p>

                    </form>

                </div>

            </div>

        </div>

    )
}

export default Login