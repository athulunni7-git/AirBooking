import { useState } from 'react'
import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from './Components/Login';
import Register from './Components/Register';
import Flights from './Components/Flights';
import MyTrips from './Components/MyTrips';
import BookFlight from './Components/BookFlight';
import Navbar from './Components/Navbar';
import Home from './Components/Home';
import AdminDashboard from './Components/admin/AdminDashboard';
import PendingUser from './Components/admin/PendingUser';
import FlightManagement from './Components/admin/FlightManagement';
import AddFlight from './Components/admin/AddFlight';
import BookingManagement from './Components/admin/BookingManagement';
import EditFlight from './Components/admin/EditFlight';
import LiveFlights from './Components/LiveFlights';
import UserDashboard from './Components/Userdashboard';

function App() {

  return (
    <>
    <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/login' element={<Login/>} />
      <Route path='/register' element={<Register/>}/>
      <Route path='/flights/' element={<Flights/>}/>
      <Route path='/mytrips' element={<MyTrips/>}/>
      <Route path='/admin-dashboard' element={<AdminDashboard/>} />
      <Route path='/book-flight/:id' element={<BookFlight/>}></Route>
      <Route path='/pending-users' element={<PendingUser/>}/>
      <Route path='/admin/flightmanagement' element={<FlightManagement/>}/>
      <Route path='/admin/addflight' element={<AddFlight/>}/>
      <Route path='/admin/bookingmanagement' element={<BookingManagement/>} />
      <Route path='/admin/editflight/:id' element={<EditFlight/>}/>
      <Route path='/liveflights' element={<LiveFlights/>}/>
      <Route path='/user-dashboard' element={<UserDashboard/>}/>
    </Routes>
    </BrowserRouter>
      
    </>
  )
}

export default App
