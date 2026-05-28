import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

/**
 * ProtectedRoute — Redirects to /login if user is not authenticated.
 * Shows a loading spinner while checking auth state.
 */
export default function ProtectedRoute({ children }) {
    const { isAuthenticated, loading } = useAuth()

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-navy-50">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-10 h-10 border-4 border-emergency-500 border-t-transparent rounded-full animate-spin" />
                    <p className="text-navy-500 text-sm">Loading...</p>
                </div>
            </div>
        )
    }

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />
    }

    return children
}
