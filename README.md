# ✈️ AirBooking – Flight Booking Management System

AirBooking is a full-stack flight booking and management web application built using **React.js, Django REST Framework, and PostgreSQL**.

The application allows users to register, search for available flights, book tickets, manage their bookings, and track live aircraft information. Administrators can manage flights, view bookings, and approve user registrations through an admin dashboard.

## ✨ Features

### 👤 User Features
- User registration and login.
- Admin approval required for new user accounts.
- JWT-based authentication with access and refresh tokens.
- Search available flights by source and destination.
- Book flight tickets.
- View booking history in My Trips.
- View booking and payment status.
- Track live aircraft information.

### 🛠️ Admin Features
- Admin dashboard.
- View, approve, or reject pending user registrations.
- Add, view, update, and delete flights.
- Manage flight status.
- View customer booking details through Booking Overview.

### ⚙️ Additional Features
- PostgreSQL database integration.
- Celery-based background email tasks.
- Email notifications using Gmail SMTP.
- Live aircraft data through the OpenSky Network API.
- Responsive frontend design.
- Simulated payment workflow (no external payment gateway integrated).

## 💻 Technology Stack

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Bootstrap 5
- Axios
- React Router

### Backend
- Python
- Django
- Django REST Framework
- Simple JWT

### Database
- PostgreSQL

### Background Tasks & Email
- Celery
- Redis (Memurai)
- Gmail SMTP

### External API
- OpenSky Network API – Live aircraft tracking

### Development Tools
- Visual Studio Code
- Git
- GitHub
- Postman

## 📁 Project Structure

```text
AirBooking/
│
├── accounts/                 # User authentication and account management
├── bookings/                 # Flight booking and payment management
├── flights/                  # Flight management and aircraft tracking
├── config/                   # Django project configuration
│
├── frontend/                 # React frontend
│   ├── public/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── services/
│       └── assets/
│
├── manage.py
├── requirements.txt
├── .env.example
├── .gitignore
└── README.md
```

## 🚀 Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/athulunni7-git/AirBooking.git
cd AirBooking
```

### 2. Backend Setup

Create and activate a virtual environment:

```bash
python -m venv venv
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

### 3. Environment Configuration

Create a `.env` file in the project root and configure the following variables:

```env
SECRET_KEY=your_django_secret_key
DEBUG=True

POSTGRESQL_PASSWORD=your_postgresql_password

EMAIL_HOST_USER=your_gmail_address
EMAIL_HOST_PASSWORD=your_gmail_app_password
```

### 4. Database Setup

Create a PostgreSQL database named `airbooking`.

Run migrations:

```bash
python manage.py migrate
```

### 5. Start the Django Backend

```bash
python manage.py runserver
```

The backend will run at:

`http://127.0.0.1:8000/`

### 6. Frontend Setup

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

The React frontend will run at the local URL displayed in your terminal.

### 7. Start Celery Worker

Make sure your Redis-compatible service (Memurai) is running.

Open another terminal from the project root:

```bash
celery -A config worker --pool=solo -l info
```

## 📸 Application Screenshots

### Home Page
![Home Page](screenshots/home.png)

### Flight Search
![Flight Search](screenshots/flightlist-search.png)

### User Dashboard
![User Dashboard](screenshots/user-dashboard.png)

### My Trips
![My Trips](screenshots/mytrips.png)

### Admin Dashboard
![Admin Dashboard](screenshots/admin-dashboard.png)

### Flight Management
![Flight Management](screenshots/flight-management.png)

### Add Flight
![Add Flight](screenshots/addflight.png)

### Booking Overview
![Booking Overview](screenshots/bookings-overview.png)

### Live Flights
![Live Flights](screenshots/liveflight.png)

## 📝 Important Notes

- New user registrations require admin approval before users can access the application.
- Payment functionality currently uses a simulated payment workflow. No external payment gateway is integrated.
- Live aircraft tracking uses data from the OpenSky Network API.
- PostgreSQL is used as the primary database.
- Environment variables must be configured in a `.env` file before running the project.

## 🔮 Future Improvements

- Integrate a real payment gateway such as Razorpay or Stripe.
- Implement flight ticket cancellation and refund functionality.
- Add email notifications for booking confirmations.
- Improve flight search with additional filters.
- Add downloadable booking confirmations or e-tickets.