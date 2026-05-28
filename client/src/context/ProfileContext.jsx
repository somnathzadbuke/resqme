import { createContext, useContext, useState, useEffect } from 'react'
import axios from 'axios'
import { useAuth } from './AuthContext'

const ProfileContext = createContext(null)

const API_URL = '/api/profile'

/**
 * ProfileProvider — Fetches and manages the emergency profile details.
 */
export function ProfileProvider({ children }) {
    const { token } = useAuth()
    const [profile, setProfile] = useState(null)
    const [loading, setLoading] = useState(false)
    const [errorBorder, setErrorBorder] = useState('')

    // Automatically fetch profile when the user's token becomes available
    useEffect(() => {
        if (token) fetchProfile()
        else setProfile(null) // Clear profile if user logs out
    }, [token])

    const getConfig = () => ({
        headers: { Authorization: `Bearer ${token}` },
    })

    // ─── Fetch Profile ─────────────────────────────────────────
    const fetchProfile = async () => {
        setLoading(true)
        setErrorBorder('')
        try {
            const res = await axios.get(API_URL, getConfig())
            setProfile(res.data.profile)
        } catch (err) {
            if (err.response?.status !== 404) {
                console.error('Failed to fetch profile', err)
                setErrorBorder('Failed to load profile')
            }
            setProfile(null) // 404 means no profile created yet, perfectly valid!
        } finally {
            setLoading(false)
        }
    }

    // ─── Update/Create Profile ──────────────────────────────────
    const upsertProfile = async (profileData) => {
        setLoading(true)
        try {
            const res = await axios.post(API_URL, profileData, getConfig())
            setProfile(res.data.profile)
            return res.data
        } catch (err) {
            console.error('Profile Upsert Error', err)
            const errorMsg = err.response?.data?.message || 'Failed to save profile'
            throw new Error(errorMsg)
        } finally {
            setLoading(false)
        }
    }

    const value = {
        profile,
        loading,
        error: errorBorder,
        fetchProfile,
        upsertProfile,
    }

    return (
        <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>
    )
}

/**
 * useProfile — Custom hook to access profile context.
 */
export function useProfile() {
    const context = useContext(ProfileContext)
    if (!context) {
        throw new Error('useProfile must be used within a ProfileProvider')
    }
    return context
}
