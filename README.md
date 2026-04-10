# AI Agent Builder - Authentication System

A complete authentication system built with FastAPI (backend) and Next.js (frontend) featuring JWT authentication, email verification, and modern UI.

## Features

- **User Registration & Login**
- **Email Verification** using Resend
- **JWT Authentication** (Access + Refresh tokens)
- **Password Hashing** with bcrypt
- **Form Validation** with React Hook Form + Zod
- **State Management** with Jotai
- **Responsive UI** with Tailwind CSS

## Tech Stack

### Backend
- FastAPI
- PostgreSQL (Neon DB)
- SQLAlchemy (async)
- JWT authentication
- Resend (email service)
- bcrypt (password hashing)

### Frontend
- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Jotai (state management)
- React Hook Form + Zod
- Axios (API calls)

## Setup Instructions

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Create virtual environment:**
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Environment setup:**
   - Copy `.env` file and update with your values:
   ```env
   DATABASE_URL=postgresql+asyncpg://username:password@host/dbname
   SECRET_KEY=your-secret-key-here
   RESEND_API_KEY=your-resend-api-key-here
   FRONTEND_URL=http://localhost:3000
   ACCESS_TOKEN_EXPIRE_MINUTES=30
   REFRESH_TOKEN_EXPIRE_DAYS=7
   ```

5. **Run the server:**
   ```bash
   uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
   ```

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Environment setup:**
   - Update `.env.local` if needed:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:8000
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```

## API Endpoints

### Authentication

#### POST /api/auth/signup
**Request:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "id": 1,
  "name": "John Doe",
  "email": "john@example.com",
  "is_verified": false
}
```

#### POST /api/auth/login
**Request:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "access_token": "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9...",
  "refresh_token": "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9...",
  "token_type": "bearer",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "is_verified": true
  }
}
```

#### POST /api/auth/verify-email
**Request:**
```json
{
  "token": "verification-token-here"
}
```

**Response:**
```json
{
  "message": "Email verified successfully"
}
```

## Project Structure

### Backend Structure
```
backend/
├── app/
│   ├── main.py              # FastAPI application
│   ├── api/
│   │   └── auth.py          # Authentication routes
│   ├── models/
│   │   └── user.py          # SQLAlchemy models
│   ├── schemas/
│   │   └── user.py          # Pydantic schemas
│   ├── services/
│   │   ├── auth.py          # Auth business logic
│   │   └── email.py         # Email service
│   └── core/
│       ├── config.py        # App configuration
│       ├── database.py      # Database connection
│       └── security.py      # JWT & password utilities
├── requirements.txt
└── .env
```

### Frontend Structure
```
frontend/
├── src/
│   ├── app/
│   │   ├── (auth)/
│   │   │   ├── login/page.tsx
│   │   │   ├── signup/page.tsx
│   │   │   └── layout.tsx
│   │   ├── dashboard/page.tsx
│   │   ├── verify-email/page.tsx
│   │   ├── layout.tsx
│   │   ├── globals.css
│   │   └── page.tsx
│   └── lib/
│       ├── api/
│       │   └── auth.ts      # API client
│       └── store/
│           └── auth.ts      # Jotai auth store
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── .env.local
```

## Usage

1. **Start both servers** (backend on :8000, frontend on :3000)
2. **Visit** http://localhost:3000
3. **Sign up** with your email
4. **Check your email** for verification link
5. **Click verification link** to verify your account
6. **Login** with your credentials
7. **Access dashboard** after successful login

## Security Features

- Passwords hashed with bcrypt
- JWT tokens with expiration
- Email verification required for login
- Input validation on both frontend and backend
- CORS protection
- Secure token storage options

## Development

- Backend API docs available at: http://localhost:8000/docs
- Frontend dev server: http://localhost:3000
- Database migrations handled automatically on startup
