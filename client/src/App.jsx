import { Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { ProfileProvider } from './context/ProfileContext'
import ScrollToTop from './components/ScrollToTop'
import ProtectedRoute from './components/ProtectedRoute'

/* ── Landing Page Sections ─────────────────────────────────── */
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import HowItWorks from './components/HowItWorks'
import UseCases from './components/UseCases'
import Features from './components/Features'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'

/* ── Standalone Pages ──────────────────────────────────────── */
import PrivacyPolicy from './pages/PrivacyPolicy'
import TermsOfService from './pages/TermsOfService'
import CookiePolicy from './pages/CookiePolicy'
import Blog from './pages/Blog'

/* ── Auth Pages ────────────────────────────────────────────── */
import Register from './pages/Register'
import Login from './pages/Login'
import ForgotPassword from './pages/ForgotPassword'
import ResetPassword from './pages/ResetPassword'
import Dashboard from './pages/Dashboard'
import EditProfile from './pages/EditProfile'
import Scan from './pages/Scan'

/**
 * LandingPage — Assembles all landing-page sections for the "/" route.
 */
function LandingPage() {
  return (
    <div className="min-h-screen bg-white text-navy-800">
      <Navbar />
      <main>
        <Hero />
        <HowItWorks />
        <UseCases />
        <Features />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

/**
 * App — Root component with AuthProvider and React Router.
 */
function App() {
  return (
    <AuthProvider>
      <ProfileProvider>
        <ScrollToTop />
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/scan/:id" element={<Scan />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-of-service" element={<TermsOfService />} />
          <Route path="/cookie-policy" element={<CookiePolicy />} />
          <Route path="/blog" element={<Blog />} />

          {/* Auth routes */}
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password/:token" element={<ResetPassword />} />

          {/* Protected routes */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile/edit"
            element={
              <ProtectedRoute>
                <EditProfile />
              </ProtectedRoute>
            }
          />
        </Routes>
      </ProfileProvider>
    </AuthProvider>
  )
}

export default App
