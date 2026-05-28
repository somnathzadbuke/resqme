import { createContext, useContext, useState, useEffect } from 'react'
import axios from 'axios'

const AuthContext = createContext(null)

/**
 * API base URL — points to Express server.
 * In production, change to your live server URL.
 */
const API_URL = '/api/auth'

/**
 * AuthProvider — Wraps the app and provides authentication state.
 * Persists JWT in localStorage for session persistence.
 * Works the same way for web and mobile (token-based).
 */
export function AuthProvider({ children }) {
    const [user, setUser] = useState(null)
    const [token, setToken] = useState(localStorage.getItem('resqme_token'))
    const [loading, setLoading] = useState(true)

    // ─── Load user on mount if token exists ─────────────────────
    useEffect(() => {
        if (token) {
            loadUser()
        } else {
            setLoading(false)
        }
    }, [])

    const loadUser = async () => {
        try {
            const res = await axios.get(`${API_URL}/me`, {
                headers: { Authorization: `Bearer ${token}` },
            })
            setUser(res.data.user)
        } catch (err) {
            // Token invalid or expired — clear it
            localStorage.removeItem('resqme_token')
            setToken(null)
            setUser(null)
        } finally {
            setLoading(false)
        }
    }

    // ─── Register ───────────────────────────────────────────────
    const register = async (name, email, password, phone = '') => {
        const res = await axios.post(`${API_URL}/register`, {
            name,
            email,
            password,
            phone,
        })
        const { token: jwt, user: userData } = res.data
        localStorage.setItem('resqme_token', jwt)
        setToken(jwt)
        setUser(userData)
        return res.data
    }

    // ─── Login ──────────────────────────────────────────────────
    const login = async (email, password) => {
        const res = await axios.post(`${API_URL}/login`, { email, password })
        const { token: jwt, user: userData } = res.data
        localStorage.setItem('resqme_token', jwt)
        setToken(jwt)
        setUser(userData)
        return res.data
    }

    // ─── Logout ─────────────────────────────────────────────────
    const logout = () => {
        localStorage.removeItem('resqme_token')
        setToken(null)
        setUser(null)
    }

    // ─── Forgot Password ───────────────────────────────────────
    const forgotPassword = async (email) => {
        const res = await axios.post(`${API_URL}/forgot-password`, { email })
        return res.data
    }

    // ─── Reset Password ────────────────────────────────────────
    const resetPassword = async (resetToken, password) => {
        const res = await axios.put(`${API_URL}/reset-password/${resetToken}`, {
            password,
        })
        const { token: jwt, user: userData } = res.data
        localStorage.setItem('resqme_token', jwt)
        setToken(jwt)
        setUser(userData)
        return res.data
    }

    const value = {
        user,
        token,
        loading,
        register,
        login,
        logout,
        forgotPassword,
        resetPassword,
        isAuthenticated: !!token && !!user,
    }

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

/**
 * useAuth — Custom hook to access auth context.
 */
export function useAuth() {
    const context = useContext(AuthContext)
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider')
    }
    return context
}
