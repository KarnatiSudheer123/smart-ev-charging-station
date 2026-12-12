import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import StationFinder from './pages/StationFinder'
import Booking from './pages/Booking'
import AdminDashboard from './pages/AdminDashboard'
import Prediction from './pages/Prediction'
import MainLayout from './layouts/MainLayout'
import { ThemeProvider } from './context/ThemeContext'
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import Login from './pages/Login'
import Register from './pages/Register'
import ForgotPassword from './pages/ForgotPassword'
import ResetPassword from './pages/ResetPassword'
import Profile from './pages/Profile'
import BookingHistory from './pages/BookingHistory'
import Transactions from './pages/Transactions'
import About from './pages/About'
import Settings from './pages/Settings'

function PrototypePage({ title }) {
  return (
    <section className="prototype-page">
      <div className="container">
        <span className="section-kicker">EV CHARGE FRONTEND</span>
        <h1>{title}</h1>
        <p>This page will be developed in the next confirmed step.</p>
        <Link className="btn btn-primary" to="/">Back to home</Link>
      </div>
    </section>
  )
}

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/admin" element={<ProtectedRoute requiredRole="ROLE_ADMIN"><AdminDashboard /></ProtectedRoute>} />
            <Route path="/prediction" element={<ProtectedRoute><Prediction /></ProtectedRoute>} />
            <Route
              path="*"
              element={
                <MainLayout>
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/find-stations" element={<StationFinder />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/forgot-password" element={<ForgotPassword />} />
                    <Route path="/reset-password" element={<ResetPassword />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/contact" element={<PrototypePage title="Contact us" />} />
                    <Route path="/stations/:id" element={<PrototypePage title="Station details" />} />
                    <Route path="/booking/:id" element={<ProtectedRoute><Booking /></ProtectedRoute>} />
                    <Route path="/booking-history" element={<ProtectedRoute><BookingHistory /></ProtectedRoute>} />
                    <Route path="/transactions" element={<ProtectedRoute><Transactions /></ProtectedRoute>} />
                    <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
                    <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
                    <Route path="/prediction" element={<ProtectedRoute><Prediction /></ProtectedRoute>} />
                    <Route path="*" element={<PrototypePage title="404 — Page not found" />} />
                  </Routes>
                </MainLayout>
              }
            />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  )
}

export default App
