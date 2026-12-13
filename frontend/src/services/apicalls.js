import axios from "axios";
import App from "../App";

const API = axios.create({baseURL: "http://127.0.0.1:8000/api"});


// REQUEST INTERCEPTOR
// Runs before every request

API.interceptors.request.use(

    (config) => {

        const token = localStorage.getItem("access");

        const publicRoutes = [
            "/auth/login/",
            "/auth/register/"
        ];

        if (token && !publicRoutes.includes(config.url)){

            config.headers.Authorization =`Bearer ${token}`;
        }

        return config;
    },

    (error) => {

        return Promise.reject(error);

    }

);


// RESPONSE INTERCEPTOR
// Runs when response comes back

API.interceptors.response.use(

    (response) => {

        return response;

    },

    async (error) => {

        const originalRequest = error.config;

        if (
            error.response?.status === 401 && !originalRequest._retry){

            originalRequest._retry = true;

            try {

                const refreshToken =
                    localStorage.getItem("refresh");

                const response = await axios.post(
                    "http://127.0.0.1:8000/api/auth/token/refresh/",
                    {
                        refresh: refreshToken
                    }
                );

                const newAccessToken =
                    response.data.access;

                localStorage.setItem(
                    "access",
                    newAccessToken
                );

                originalRequest.headers.Authorization =
                    `Bearer ${newAccessToken}`;

                return API(originalRequest);

            }
            catch (refreshError) {

                localStorage.clear();
                window.location.href = "/";
                return Promise.reject(
                    refreshError
                );
            }
        }

        return Promise.reject(error);

    }

);


export async function RegisterUser(data) {

    return await API.post("/auth/register/",data);

}


export async function LoginUser(data) {

    return await API.post("/auth/login/",data);
   
}


export async function GetAllFlights() {

    return await API.get("/flights/");

}

export async function SearchFlight(source,destination) {

    return await API.get( `/flights/?source=${source}&destination=${destination}`);
    
}

export async function createBooking(data) {

    return await API.post("/bookings/",data);
    
}

export async function getFlight(id) {

    return await API.get(`/flights/${id}/`);
    
}


export async function myTrips() {

    return await API.get(`/bookings`)
    
}

export async function getPendingUsers() {

    return await API.get("/auth/admin/users/pending/");
    
}

export async function rejectUser(id) {

    return await  API.post(`/auth/admin/users/${id}/reject/`);
    
}

export async function approveUser(id) {

    return await API.post(`/auth/admin/users/${id}/approve/`)
    
}

export async function adminDashboard() {

    return await API.get(`/auth/admin/dashboard`)
    
}

export async function getAdminFlights() {
    return await API.get("/auth/admin/flights/");
}

export async function createFlight(data) {
    return await API.post("/auth/admin/flights/", data);
}

export async function updateFlightStatus(id, data) {
    return await API.put(`/auth/admin/flights/${id}/status/`, data);
}


export async function getAdminFlight(id) {
    return await API.get(`/auth/admin/flights/${id}/`);
}

export async function editFlight(id, data) {
    return await API.put(`/auth/admin/flights/${id}/`, data);
}

export async function deleteFlight(id) {
    return await API.delete(`/auth/admin/flights/${id}/`)
    
}

export async function getAdminBookings() {

    return await API.get(`/auth/admin/bookings/`)
    
}

export async function getLiveFlights() {
    return await API.get("/flights/live/");
}