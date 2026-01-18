# Booking Dashboard Frontend

Next.js 15 application for managing bookings.

## Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn

### Step 1: Install Dependencies

```bash
npm install
```

### Step 2: Setup Environment

Create `.env.local` file with:

```env
NEXT_PUBLIC_API_URL=http://127.0.0.1:8000/api/v1
```

**Windows:**
```bash
copy env.template .env.local
```

**Unix/Mac:**
```bash
cp env.template .env.local
```

### Step 3: Start Development Server

```bash
npm run dev
```

The app will be available at: **http://localhost:3000**

## Common Issues

### "API not reachable" or "Failed to fetch"

1. **Check backend is running:**
   - Verify Laravel server is running on port 8000
   - Test: `curl http://127.0.0.1:8000/api/v1/bookings`

2. **Check .env.local:**
   - Verify `NEXT_PUBLIC_API_URL` is set correctly
   - Must match backend URL exactly

3. **Restart Next.js:**
   - Stop the dev server (Ctrl+C)
   - Run `npm run dev` again
   - Environment variables require server restart

### CORS Errors

- Backend CORS is configured for `localhost:3000`
- If using `127.0.0.1:3000`, it should also work
- If using a different port, update `backend/laravel-api/config/cors.php`

### "Module not found"

- Run: `npm install`
- Delete `node_modules` and `package-lock.json`, then `npm install` again

### Build Errors

- Clear Next.js cache: Delete `.next` folder
- Run: `npm run build` to see detailed errors

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NEXT_PUBLIC_API_URL` | Laravel API base URL | `http://localhost:8000/api/v1` |

## Project Structure

```
app/
  ├── page.tsx              # Dashboard home
  ├── bookings/
  │   ├── page.tsx         # Bookings list
  │   ├── new/page.tsx     # Create booking
  │   └── [id]/edit/page.tsx  # Edit booking
components/
  ├── Toast.tsx            # Toast notifications
  ├── ConfirmDialog.tsx    # Delete confirmation
  ├── LoadingSkeleton.tsx  # Loading states
  └── Navigation.tsx       # Navigation bar
lib/
  └── api.ts               # API client functions
```

## Features

- Dashboard with booking statistics
- Booking list with filtering and pagination
- Create/Edit booking forms
- Delete with confirmation
- Responsive design
- Error handling and loading states

