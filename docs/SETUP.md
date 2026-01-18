# Setup Guide

This guide will help you set up and run the booking management system locally.

## Prerequisites

- PHP 8.1 or higher
- Composer
- Node.js 18+ and npm
- MySQL 8.0 or higher
- Web server (Apache/Nginx) or PHP built-in server

## Part 1: Database Setup

### Step 1: Create Databases

Create two MySQL databases:

```sql
CREATE DATABASE main_db;
CREATE DATABASE analytics_db;
```

### Step 2: Configure Database Access

Update your MySQL user credentials or create a new user:

```sql
CREATE USER 'booking_user'@'localhost' IDENTIFIED BY 'your_password';
GRANT ALL PRIVILEGES ON main_db.* TO 'booking_user'@'localhost';
GRANT ALL PRIVILEGES ON analytics_db.* TO 'booking_user'@'localhost';
FLUSH PRIVILEGES;
```

### Step 3: Run Laravel Migrations

Navigate to the Laravel API directory and run migrations:

```bash
cd backend/laravel-api
php artisan migrate
```

This will create the `bookings` table in `main_db` and `booking_logs` table in `analytics_db`.

## Part 2: Backend Setup (Laravel API)

### Step 1: Install Dependencies

```bash
cd backend/laravel-api
composer install
```

### Step 2: Environment Configuration

Copy the `.env.example` file to `.env`:

```bash
cp .env.example .env
```

Update the `.env` file with your database credentials:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=main_db
DB_USERNAME=booking_user
DB_PASSWORD=your_password

ANALYTICS_DB_HOST=127.0.0.1
ANALYTICS_DB_PORT=3306
ANALYTICS_DB_DATABASE=analytics_db
ANALYTICS_DB_USERNAME=booking_user
ANALYTICS_DB_PASSWORD=your_password
```

### Step 3: Generate Application Key

```bash
php artisan key:generate
```

### Step 4: Start Laravel Server

```bash
php artisan serve
```

The API will be available at `http://localhost:8000`

### Step 5: Verify API Endpoints

You can test the API endpoints using curl or Postman:

```bash
# Get all bookings
curl http://localhost:8000/api/v1/bookings

# Create a booking
curl -X POST http://localhost:8000/api/v1/bookings \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "customer_name": "John Doe",
    "booking_date": "2024-12-25 14:00:00",
    "status": "pending"
  }'
```

## Part 3: Frontend Setup (Next.js)

### Step 1: Install Dependencies

```bash
cd frontend/booking-dashboard
npm install
```

### Step 2: Environment Configuration

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Update `.env.local` with your Laravel API URL:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1
```

### Step 3: Start Development Server

```bash
npm run dev
```

The frontend will be available at `http://localhost:3000`

## Part 4: Legacy PHP Code (Optional Testing)

### Setup

The legacy PHP files are located in `backend/legacy/`. To test them:

1. Update `config.php` with your database credentials
2. Make sure your web server can execute PHP files in that directory
3. Access via: `http://localhost/legacy/refactored_booking.php?id=1&site_id=1`

**Note:** The legacy code requires a `bookings` table in `main_db` and optionally a `customers` table in site-specific databases.

## Testing the Complete Flow

1. **Start Backend:**
   ```bash
   cd backend/laravel-api
   php artisan serve
   ```

2. **Start Frontend:**
   ```bash
   cd frontend/booking-dashboard
   npm run dev
   ```

3. **Access the Dashboard:**
   - Open `http://localhost:3000` in your browser
   - You'll see the booking dashboard

4. **Test Booking Operations:**
   - Create a new booking from the dashboard
   - View the booking in the bookings list
   - Edit the booking
   - Delete the booking (with confirmation)
   - Check analytics in the dashboard

5. **Verify Analytics Logging:**
   - All booking operations are automatically logged to `analytics_db.booking_logs`
   - View logs in the analytics database or through the API endpoint:
     ```bash
     curl http://localhost:8000/api/v1/analytics/bookings
     ```

## Troubleshooting

### Database Connection Errors

- Verify database credentials in `.env`
- Ensure MySQL is running
- Check database names match exactly (case-sensitive on Linux)

### CORS Issues

If you encounter CORS errors between frontend and backend, Laravel handles this by default. If needed, check `config/cors.php` settings.

### API Not Responding

- Verify Laravel server is running on port 8000
- Check `storage/logs/laravel.log` for errors
- Ensure `.env` file exists and has correct values

### Frontend Build Issues

- Delete `node_modules` and `package-lock.json`, then run `npm install` again
- Verify Node.js version is 18 or higher
- Check that `.env.local` has the correct API URL

## Production Deployment Notes

For production deployment:

1. Set `APP_ENV=production` in Laravel `.env`
2. Set `APP_DEBUG=false`
3. Run `php artisan config:cache` and `php artisan route:cache`
4. Build Next.js: `npm run build`
5. Configure proper database connections and security
6. Set up proper authentication (Sanctum tokens or API keys)
7. Configure CORS properly for your domain

