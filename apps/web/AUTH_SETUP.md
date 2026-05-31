# Authentication Setup Guide

## Overview
This application now supports **two authentication methods**:
1. **Email/Password** with email verification
2. **Google OAuth** (auto-verified)

## Features Implemented

✅ Email/password registration with verification codes  
✅ 6-digit verification code sent via email  
✅ Code expires after 15 minutes  
✅ Resend verification code functionality  
✅ Google OAuth authentication  
✅ Middleware protection for authenticated routes  
✅ Redirect registered users from signup to login  
✅ Only verified users can login  

## Database Schema Changes

### Users Table
- Added `passwordHash` - stores bcrypt hashed passwords
- Added `emailVerified` - boolean flag for email verification status
- Made `email` field required and unique

### Verification Codes Table (New)
- `id` - UUID primary key
- `email` - user's email
- `code` - 6-digit verification code
- `expiresAt` - expiration timestamp (15 minutes)
- `createdAt` - creation timestamp

## Environment Variables Required

Create a `.env.local` file in `apps/web/` with:

```env
# Database
DATABASE_URL=postgresql://user:password@host:5432/database

# NextAuth
AUTH_SECRET=your-secret-key-here
AUTH_GOOGLE_ID=your-google-client-id
AUTH_GOOGLE_SECRET=your-google-client-secret

# SMTP Email Configuration
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
SMTP_FROM=noreply@concretebuild.org
```

### SMTP Setup (Gmail Example)

1. Enable 2-factor authentication on your Google account
2. Generate an App Password: https://myaccount.google.com/apppasswords
3. Use the app password as `SMTP_PASS`

## API Routes

### POST `/api/auth/register`
Register a new user with email/password.

**Request:**
```json
{
  "email": "user@example.com",
  "password": "securepassword",
  "displayName": "John Doe"
}
```

**Response:** Sends verification code to email

### POST `/api/auth/verify`
Verify email with 6-digit code.

**Request:**
```json
{
  "email": "user@example.com",
  "code": "123456"
}
```

**Response:** Marks user as verified

### POST `/api/auth/resend-code`
Resend verification code.

**Request:**
```json
{
  "email": "user@example.com"
}
```

**Response:** Sends new verification code

## User Flow

### Email/Password Registration
1. User fills signup form → `/signup`
2. System creates unverified user and sends verification code
3. User redirected to → `/verify?email=user@example.com`
4. User enters 6-digit code
5. System verifies code and marks user as verified
6. User redirected to → `/login`
7. User can now login with email/password

### Google OAuth
1. User clicks "Continue with Google" → `/login` or `/signup`
2. Google OAuth flow
3. User auto-created with `emailVerified: true`
4. User redirected to → `/dashboard`

### Middleware Protection
- Unauthenticated users accessing `/dashboard` → redirected to `/login`
- Authenticated users accessing `/login`, `/signup`, `/verify` → redirected to `/dashboard`

## Database Migration

To apply schema changes to your database:

```bash
cd apps/web
pnpm drizzle-kit generate
pnpm drizzle-kit migrate
```

Or manually run the SQL:

```sql
-- Add new columns to users table
ALTER TABLE users 
  ADD COLUMN password_hash VARCHAR,
  ADD COLUMN email_verified BOOLEAN DEFAULT false,
  ALTER COLUMN email SET NOT NULL,
  ADD CONSTRAINT users_email_unique UNIQUE (email);

-- Create verification_codes table
CREATE TABLE verification_codes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR NOT NULL,
  code VARCHAR(6) NOT NULL,
  expires_at TIMESTAMP NOT NULL,
  created_at TIMESTAMP DEFAULT NOW() NOT NULL
);
```

## Testing

1. **Email Registration:**
   - Go to `/signup`
   - Fill email/password form
   - Check email for verification code
   - Enter code on `/verify` page
   - Login at `/login`

2. **Google OAuth:**
   - Go to `/login` or `/signup`
   - Click "Continue with Google"
   - Authorize with Google
   - Redirected to `/dashboard`

3. **Middleware:**
   - Try accessing `/dashboard` without login → redirected to `/login`
   - Login and try accessing `/signup` → redirected to `/dashboard`

## Security Features

- Passwords hashed with bcrypt (10 rounds)
- Verification codes expire after 15 minutes
- Only verified users can login
- Email uniqueness enforced at database level
- CSRF protection via NextAuth
- Secure session management with JWT

## Troubleshooting

**Email not sending:**
- Check SMTP credentials in `.env.local`
- Verify SMTP_HOST and SMTP_PORT are correct
- For Gmail, ensure App Password is used (not regular password)

**Database errors:**
- Ensure DATABASE_URL is correct
- Run migrations: `pnpm drizzle-kit migrate`
- Check database connection

**Login fails:**
- Ensure user has verified email
- Check password is correct (min 8 characters)
- Verify AUTH_SECRET is set in `.env.local`
