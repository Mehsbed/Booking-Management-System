# Setup Guide

Complete step-by-step guide to set up and run the Booking Management System.

## 📋 Prerequisites

Before starting, ensure you have the following installed:

### Required Software

1. **PHP 8.1 or higher**
   - Download from: https://www.php.net/downloads.php
   - Verify installation: `php -v`
   - Required extensions: `pdo_mysql`, `mysqli`, `openssl`, `mbstring`, `xml`, `curl`

2. **Composer** (PHP Package Manager)
   - Download from: https://getcomposer.org/download/
   - Verify installation: `composer --version`

3. **Node.js 18+ and npm**
   - Download from: https://nodejs.org/
   - Verify installation: `node -v` and `npm -v`

4. **MySQL 8.0+**
   - Download from: https://dev.mysql.com/downloads/mysql/
   - Verify installation: `mysql --version`

5. **Git** (optional, for cloning)
   - Download from: https://git-scm.com/downloads

## 🔧 Step-by-Step Installation

### Step 1: Get the Project

If cloning from repository:
```bash
git clone <repository-url>
cd louis-charles-assignment
```

Or extract the project folder to your desired location.

### Step 2: Configure PHP (Windows)

If you're on Windows and PHP extensions aren't loading:

1. **Locate php.ini file:**
   ```bash
   php --ini
   ```
   Note the path (usually `C:\Program Files\php-8.x\php.ini`)

2. **Edit php.ini** (as Administrator):
   - Open `php.ini` in a text editor (run as Administrator)
   - Find and uncomment these lines:
     ```ini
     extension=mysqli
     extension=pdo_mysql
     extension=openssl
     extension=mbstring
     ```
   - Set extension directory (if needed):
     ```ini
     extension_dir = "C:\Program Files\php-8.x\ext"
     ```
   - Save and restart any running PHP processes

3. **Verify extensions:**
   ```bash
   php -m | findstr -i "mysqli pdo_mysql openssl"
   ```

### Step 3: Backend Setup (Laravel API)

1. **Navigate to backend directory:**
   ```bash
   cd backend/laravel-api
   ```

2. **Install PHP dependencies:**
   ```bash
   composer install
   ```
   This will download all Laravel packages and dependencies.

3. **Create environment file:**
   ```bash
   copy .env.example .env
   ```
   (Linux/Mac: `cp .env.example .env`)

4. **Generate application key:**
   ```bash
   php artisan key:generate
   ```

5. **Configure database in .env file:**
   
   Open `.env` file and update these sections:
   ```env
   APP_NAME="Booking Management API"
   APP_ENV=local
   APP_DEBUG=true
   
   DB_CONNECTION=mysql
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_DATABASE=main_db
   DB_USERNAME=root
   DB_PASSWORD=your_mysql_password
   
   ANALYTICS_DB_CONNECTION=mysql
   ANALYTICS_DB_HOST=127.0.0.1
   ANALYTICS_DB_PORT=3306
   ANALYTICS_DB_DATABASE=analytics_db
   ANALYTICS_DB_USERNAME=root
   ANALYTICS_DB_PASSWORD=your_mysql_password
   ```
   
   **Important:** Replace `your_mysql_password` with your actual MySQL root password.

### Step 4: Database Setup

1. **Start MySQL service:**
   - Windows: Check Services app, ensure MySQL is running
   - Linux/Mac: `sudo systemctl start mysql` or `brew services start mysql`

2. **Create databases:**
   ```bash
   mysql -u root -p
   ```
   Enter your MySQL password when prompted, then:
   ```sql
   CREATE DATABASE main_db;
   CREATE DATABASE analytics_db;
   EXIT;
   ```
   
   Or using command line:
   ```bash
   mysql -u root -p -e "CREATE DATABASE main_db; CREATE DATABASE analytics_db;"
   ```

3. **Run migrations:**
   ```bash
   cd backend/laravel-api
   php artisan migrate
   ```
   
   This will create all necessary tables:
   - `bookings` table in `main_db`
   - `booking_logs` table in `analytics_db`
   - `migrations` table (Laravel migration tracking)
   - `personal_access_tokens` table (for API authentication)

4. **Verify tables created:**
   ```bash
   mysql -u root -p main_db -e "SHOW TABLES;"
   mysql -u root -p analytics_db -e "SHOW TABLES;"
   ```

### Step 5: Frontend Setup (Next.js)

1. **Navigate to frontend directory:**
   ```bash
   cd ../../frontend/booking-dashboard
   ```

2. **Install Node.js dependencies:**
   ```bash
   npm install
   ```
   This will download all React, Next.js, and other frontend packages.

3. **Create environment file:**
   ```bash
   copy env.template .env.local
   ```
   (Linux/Mac: `cp env.template .env.local`)

4. **Configure API URL in .env.local:**
   
   Open `.env.local` and ensure:
   ```env
   NEXT_PUBLIC_API_URL=http://127.0.0.1:8000/api/v1
   ```
   
   This tells the frontend where to find the backend API.

### Step 6: Start the Application

You need **two terminal windows** - one for backend, one for frontend.

#### Terminal 1 - Backend Server:
```bash
cd backend/laravel-api
php artisan serve --port=8000
```

You should see:
```
INFO  Server running on [http://127.0.0.1:8000]
```

#### Terminal 2 - Frontend Server:
```bash
cd frontend/booking-dashboard
npm run dev
```

You should see:
```
  ▲ Next.js 15.x.x
  - Local:        http://localhost:3000
```

### Step 7: Verify Installation

1. **Test Backend API:**
   - Open browser: http://127.0.0.1:8000/
   - Should see API information JSON
   - Test endpoint: http://127.0.0.1:8000/api/v1/bookings
   - Should return empty array `{"data":[],"total":0,...}`

2. **Test Frontend:**
   - Open browser: http://localhost:3000
   - Should see the booking dashboard
   - Try creating a booking

## 🐛 Troubleshooting

### PHP Extensions Not Loading

**Windows:**
1. Check `php.ini` location: `php --ini`
2. Edit `php.ini` as Administrator
3. Uncomment: `extension=mysqli`, `extension=pdo_mysql`
4. Set `extension_dir` to correct path
5. Restart terminal/command prompt

**Linux/Mac:**
```bash
sudo apt-get install php-mysql php-pdo-mysql  # Ubuntu/Debian
brew install php@8.1  # macOS with Homebrew
```

### Database Connection Errors

**Error: "Access denied for user 'root'@'localhost'"**
- Check MySQL password in `.env` file
- Verify MySQL service is running
- Test connection: `mysql -u root -p`

**Error: "Unknown database 'main_db'"**
- Create databases manually (see Step 4)
- Or run: `php artisan migrate` (Laravel will create if configured)

**Error: "SQLSTATE[HY000] [2002] Connection refused"**
- MySQL service not running
- Check MySQL host/port in `.env`
- Windows: Check Services app
- Linux: `sudo systemctl status mysql`

### Laravel Errors

**Error: "No application encryption key has been specified"**
```bash
php artisan key:generate
```

**Error: "Target class [web] does not exist"**
- Already fixed in this project
- If occurs: Check `app/Http/Kernel.php` has 'web' middleware group

**Error: "Class 'DB' not found"**
```bash
php artisan config:clear
php artisan cache:clear
```

### Frontend Errors

**Error: "Module not found"**
```bash
cd frontend/booking-dashboard
rm -rf node_modules package-lock.json
npm install
```

**Error: "Cannot connect to API"**
- Check backend is running on port 8000
- Verify `.env.local` has correct `NEXT_PUBLIC_API_URL`
- Check CORS settings in Laravel (should be enabled)

**Port Already in Use**
- Backend (8000): Kill process or use different port
- Frontend (3000): Kill process or use `npm run dev -- -p 3001`

### Migration Errors

**Error: "Table already exists"**
```bash
php artisan migrate:fresh
```
⚠️ Warning: This will drop all tables and recreate them!

**Error: "Incorrect table name ''"**
```bash
php artisan config:clear
php artisan migrate
```

## ✅ Verification Checklist

After setup, verify:

- [ ] PHP version 8.1+ installed
- [ ] Composer installed and working
- [ ] Node.js 18+ installed
- [ ] MySQL running and accessible
- [ ] Databases created (main_db, analytics_db)
- [ ] Laravel dependencies installed (`composer install`)
- [ ] Frontend dependencies installed (`npm install`)
- [ ] `.env` file configured with correct database credentials
- [ ] `.env.local` file configured with API URL
- [ ] Migrations run successfully
- [ ] Backend server starts without errors
- [ ] Frontend server starts without errors
- [ ] Backend API accessible (http://127.0.0.1:8000/)
- [ ] Frontend accessible (http://localhost:3000)
- [ ] Can create a booking from frontend
- [ ] Booking appears in database

## 🚀 Next Steps

Once everything is working:

1. **Explore the API:**
   - Visit http://127.0.0.1:8000/ for API documentation
   - Test endpoints using browser or Postman

2. **Use the Dashboard:**
   - Create bookings
   - View analytics
   - Filter and search bookings

3. **Read Documentation:**
   - See [ARCHITECTURE.md](ARCHITECTURE.md) for project structure
   - See [README.md](README.md) for API endpoints

## 📞 Need Help?

If you encounter issues not covered here:

1. Check Laravel logs: `backend/laravel-api/storage/logs/laravel.log`
2. Check browser console for frontend errors
3. Verify all prerequisites are installed correctly
4. Ensure all services (MySQL, PHP, Node) are running

