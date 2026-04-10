'use client'

import { atom, useAtom } from 'jotai'
import { useEffect } from 'react'
import { User } from '@/lib/api/auth'

interface AuthState {
  user: User | null
  accessToken: string | null
  refreshToken: string | null
  loading: boolean
}

const authAtom = atom<AuthState>({
  user: null,
  accessToken: null,
  refreshToken: null,
  loading: true,
})

const STORAGE_KEYS = {
  USER: 'auth_user',
  ACCESS_TOKEN: 'auth_access_token',
  REFRESH_TOKEN: 'auth_refresh_token',
}

export const useAuthStore = () => {
  const [auth, setAuth] = useAtom(authAtom)

  // Load auth state from localStorage on mount
  useEffect(() => {
    const loadAuthFromStorage = () => {
      try {
        const user = localStorage.getItem(STORAGE_KEYS.USER)
        const accessToken = localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN)
        const refreshToken = localStorage.getItem(STORAGE_KEYS.REFRESH_TOKEN)

        if (user && accessToken) {
          setAuth({
            user: JSON.parse(user),
            accessToken,
            refreshToken,
            loading: false,
          })
        } else {
          setAuth(prev => ({ ...prev, loading: false }))
        }
      } catch (error) {
        console.error('Error loading auth from storage:', error)
        setAuth(prev => ({ ...prev, loading: false }))
      }
    }

    loadAuthFromStorage()
  }, [])

  const setAuthData = (user: User, accessToken: string, refreshToken: string) => {
    try {
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user))
      localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, accessToken)
      localStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, refreshToken)

      setAuth({
        user,
        accessToken,
        refreshToken,
        loading: false,
      })
    } catch (error) {
      console.error('Error saving auth to storage:', error)
    }
  }

  const logout = () => {
    try {
      localStorage.removeItem(STORAGE_KEYS.USER)
      localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN)
      localStorage.removeItem(STORAGE_KEYS.REFRESH_TOKEN)

      setAuth({
        user: null,
        accessToken: null,
        refreshToken: null,
        loading: false,
      })
    } catch (error) {
      console.error('Error clearing auth from storage:', error)
    }
  }

  return {
    ...auth,
    setAuth: setAuthData,
    logout,
  }
}