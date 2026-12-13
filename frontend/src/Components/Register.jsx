import React, { useState } from 'react'
import { RegisterUser } from '../services/apicalls';
import { useNavigate } from 'react-router-dom';
import './Register.css'

function Register() {

const [data, setData] = useState({
    username: '',
    password: '',
    email: ''
})    
    const navigate = useNavigate()
  

  async function handleSubmit(event) {
    event.preventDefault();
    try{
    let res = await RegisterUser(data)
    console.log(res)

    if (res.status == 201){
        navigate("/login")
    }
  }
  catch (error) {

    if (error.response.data.username) {
        alert(error.response.data.username[0])
    }
    else if (error.response.data.email) {
        alert(error.response.data.email[0])
    }
    else if (error.response.data.password) {
        alert(error.response.data.password[0])
    }
    else {
        alert("Registration failed. Please try again.")
    }

}
}

  return (

    <>

    <div className="register-page">

        <div className="register-container">

            {/* LEFT SECTION */}

            <div className="register-visual">

                <div className="register-visual__content">

                    <span className="register-eyebrow">
                        ✦ YOUR JOURNEY STARTS HERE
                    </span>

                    <h1>
                        The world is
                        <br />
                        waiting for <span>you.</span>
                    </h1>

                    <p>
                        Create your AirBooking account and discover
                        a simpler way to explore destinations,
                        book flights and manage your journeys.
                    </p>

                    <div className="register-visual__image">

                        

                        <div className="register-visual__caption">

                            <span>YOUR NEXT ADVENTURE</span>

                            <h3>Travel without limits.</h3>

                        </div>

                    </div>

                    <div className="register-visual__footer">
                        Discover. Book. Travel.
                    </div>

                </div>

            </div>


            {/* RIGHT SECTION */}

            <div className="register-form-section">

                <form className="register-form" onSubmit={handleSubmit}>

                    <div className="register-form__heading">

                        <span className="register-label">
                            GET STARTED
                        </span>

                        <h2>Create your account</h2>

                        <p>
                            Join AirBooking and make your next journey happen.
                        </p>

                    </div>


                    {/* USERNAME */}

                    <div className="register-field">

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


                    {/* EMAIL */}

                    <div className="register-field">

                        <label htmlFor="email">
                            Email Address
                        </label>

                        <input
                            id="email"
                            name="email"
                            type="email"
                            placeholder="Enter your email address"
                            onChange={(e)=>setData({...data,email:e.target.value})}
                            autoComplete="email"
                            required
                        />

                    </div>


                    {/* PASSWORD */}

                    <div className="register-field">

                        <label htmlFor="password">
                            Password
                        </label>

                        <input
                            id="password"
                            name="password"
                            type="password"
                            placeholder="Create a password"
                            onChange={(e)=>setData({...data,password:e.target.value})}
                            autoComplete="new-password"
                            required
                        />

                    </div>


                    {/* REGISTER BUTTON */}

                    <button
                        type="submit"
                        className="register-submit"
                    >
                        Create Account
                        <span>→</span>
                    </button>


                    <div className="register-divider">
                        <span>Already have an account?</span>
                    </div>


                    <button
                        type="button"
                        className="register-login"
                        onClick={() => navigate("/login")}
                    >
                        Sign In
                    </button>


                    <p className="register-terms">
                        By creating an account, you agree to use
                        AirBooking responsibly.
                    </p>

                </form>

            </div>

        </div>

    </div>
    </>

  )

}
export default Register