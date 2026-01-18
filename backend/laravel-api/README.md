# Laravel Booking API

## Quick Start

### Prerequisites
- PHP 8.1+
- Composer
- MySQL 8.0+

### Step 1: Install Dependencies

```bash
composer install
```

### Step 2: Create Databases

In MySQL, create two databases:

```sql
CREATE DATABASE main_db;
CREATE DATABASE analytics_db;
```

### Step 3: Setup Environment

**Windows:**
```bash
copy .env.example .env
```

**Unix/Mac:**
```bash
cp .env.example .env
```

Then edit `.env` and update:
- `DB_USERNAME` (default: root)
- `DB_PASSWORD` (default: empty)
- `ANALYTICS_DB_USERNAME` (default: root)
- `ANALYTICS_DB_PASSWORD` (default: empty)

### Step 4: Generate Key and Run Migrations

```bash
php artisan key:generate
php artisan migrate
```

### Step 5: Start Server

```bash
php artisan serve
```

The API will be available at: **http://127.0.0.1:8000/api/v1**

## Quick Setup Script

**Windows:**
```bash
setup-local.bat
```

**Unix/Mac:**
```bash
chmod +x setup-local.sh
./setup-local.sh
```

## Common Issues

### "Database not found"
- Verify both `main_db` and `analytics_db` exist in MySQL
- Check database names in `.env` match exactly

### "APP_KEY missing"
- Run: `php artisan key:generate`

### "Connection refused" or "SQLSTATE[HY000] [1045]"
- Verify MySQL is running
- Check `DB_USERNAME` and `DB_PASSWORD` in `.env`
- Test connection: `mysql -u root -p`

### "No application encryption key has been specified"
- Run: `php artisan key:generate`

### CORS Errors (from frontend)
- CORS is configured for `http://localhost:3000` and `http://127.0.0.1:3000`
- If using different port, update `config/cors.php`

## API Endpoints

- `GET /api/v1/bookings` - List bookings
- `POST /api/v1/bookings` - Create booking
- `GET /api/v1/bookings/{id}` - Get booking
- `PUT /api/v1/bookings/{id}` - Update booking
- `DELETE /api/v1/bookings/{id}` - Delete booking
- `GET /api/v1/analytics/bookings` - Get analytics

## Testing

Test the API with curl:

```bash
# Get all bookings
curl http://127.0.0.1:8000/api/v1/bookings

# Create a booking
curl -X POST http://127.0.0.1:8000/api/v1/bookings \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","booking_date":"2024-12-25 14:00:00"}'
```

