import axios from 'axios'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

export interface LoginData {
  email: string
  password: string
}

export interface SignupData {
  name: string
  email: string
  password: string
}

export interface User {
  id: number
  name: string
  email: string
  is_verified: boolean
}

export interface AuthResponse {
  access_token: string
  refresh_token: string
  token_type: string
  user: User
}

export interface VerifyEmailData {
  token: string
}

export const authApi = {
  login: (data: LoginData) => 
    api.post<AuthResponse>('/api/auth/login', data),
  
  signup: (data: SignupData) => 
    api.post<User>('/api/auth/signup', data),
  
  verifyEmail: (data: VerifyEmailData) => 
    api.post('/api/auth/verify-email', data),
}

export default api