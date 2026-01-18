# Booking Management System

A full-stack booking management application built with Laravel (PHP) and Next.js (React/TypeScript). This project demonstrates modern web development practices including RESTful API design, database architecture, and responsive UI development.

## 🚀 Features

- **RESTful API** - Complete CRUD operations for bookings
- **Multi-Database Architecture** - Separate databases for main data and analytics
- **Real-time Analytics** - Booking activity tracking and logging
- **Modern Frontend** - Responsive dashboard built with Next.js 15
- **Form Validation** - Client and server-side validation
- **Error Handling** - Graceful error responses and user feedback
- **Search & Filtering** - Advanced booking search and filtering capabilities
- **Pagination** - Efficient data loading with pagination

## 📋 Tech Stack

### Backend
- **PHP 8.1+** - Modern PHP features
- **Laravel 10** - Robust PHP framework
- **MySQL 8.0** - Relational database
- **Composer** - PHP dependency management

### Frontend
- **Next.js 15** - React framework with SSR
- **React 18** - UI library
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **React Hook Form** - Form state management
- **Recharts** - Data visualization

## 📁 Project Structure

```
louis-charles-assignment/
├── backend/
│   ├── laravel-api/          # Laravel REST API
│   │   ├── app/
│   │   │   ├── Http/
│   │   │   │   ├── Controllers/    # API controllers
│   │   │   │   ├── Requests/       # Form request validation
│   │   │   │   └── Kernel.php      # Middleware configuration
│   │   │   └── Models/             # Eloquent models
│   │   ├── database/
│   │   │   └── migrations/         # Database migrations
│   │   ├── routes/
│   │   │   ├── api.php             # API routes
│   │   │   └── web.php             # Web routes
│   │   └── config/                 # Configuration files
│   └── legacy/                     # Legacy PHP code (reference)
├── frontend/
│   └── booking-dashboard/         # Next.js frontend
│       ├── app/                    # Next.js app directory
│       ├── components/             # React components
│       └── lib/                    # Utility functions
├── docs/                           # Documentation
├── .gitignore                      # Git ignore rules
├── README.md                       # This file
├── SETUP.md                        # Installation guide
└── ARCHITECTURE.md                 # Architecture documentation
```

## 🏃 Quick Start

### Prerequisites

- **PHP 8.1+** with extensions: `pdo_mysql`, `mysqli`, `openssl`, `mbstring`
- **Composer** - PHP package manager
- **Node.js 18+** and **npm** - JavaScript runtime
- **MySQL 8.0+** - Database server

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd louis-charles-assignment
   ```

2. **Backend Setup**
   ```bash
   cd backend/laravel-api
   composer install
   cp .env.example .env
   php artisan key:generate
   ```
   
   Configure `.env` file:
   ```env
   DB_CONNECTION=mysql
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_DATABASE=main_db
   DB_USERNAME=root
   DB_PASSWORD=your_password
   
   ANALYTICS_DB_CONNECTION=mysql
   ANALYTICS_DB_HOST=127.0.0.1
   ANALYTICS_DB_PORT=3306
   ANALYTICS_DB_DATABASE=analytics_db
   ANALYTICS_DB_USERNAME=root
   ANALYTICS_DB_PASSWORD=your_password
   ```

3. **Database Setup**
   ```bash
   # Create databases
   mysql -u root -p -e "CREATE DATABASE main_db; CREATE DATABASE analytics_db;"
   
   # Run migrations
   php artisan migrate
   ```

4. **Frontend Setup**
   ```bash
   cd ../../frontend/booking-dashboard
   npm install
   cp env.template .env.local
   ```
   
   Configure `.env.local`:
   ```env
   NEXT_PUBLIC_API_URL=http://127.0.0.1:8000/api/v1
   ```

5. **Start Servers**
   
   **Backend (Terminal 1):**
   ```bash
   cd backend/laravel-api
   php artisan serve --port=8000
   ```
   
   **Frontend (Terminal 2):**
   ```bash
   cd frontend/booking-dashboard
   npm run dev
   ```

6. **Access Application**
   - Frontend: http://localhost:3000
   - Backend API: http://127.0.0.1:8000/api/v1
   - API Info: http://127.0.0.1:8000/

## 📚 Documentation

- **[SETUP.md](SETUP.md)** - Detailed installation and setup guide
- **[ARCHITECTURE.md](ARCHITECTURE.md)** - Project architecture and design decisions

## 🔌 API Endpoints

### Bookings
- `GET /api/v1/bookings` - List all bookings (paginated, filterable)
- `POST /api/v1/bookings` - Create new booking
- `GET /api/v1/bookings/{id}` - Get booking details
- `PUT /api/v1/bookings/{id}` - Update booking
- `DELETE /api/v1/bookings/{id}` - Delete booking

### Analytics
- `GET /api/v1/analytics/bookings` - Get booking analytics and logs

### Query Parameters (GET /api/v1/bookings)
- `status` - Filter by status (pending, confirmed, cancelled)
- `site_id` - Filter by site ID
- `search` - Search by email or customer name
- `sort_by` - Sort field (default: booking_date)
- `sort_order` - Sort direction (asc/desc, default: desc)
- `per_page` - Items per page (default: 15)
- `page` - Page number

## 🗄️ Database Schema

### main_db.bookings
```sql
- id (bigint, primary key)
- email (varchar, required, indexed)
- customer_name (varchar, nullable)
- booking_date (datetime, required)
- status (varchar, default: 'pending', indexed)
- site_id (integer, default: 1)
- notes (text, nullable)
- created_at, updated_at (timestamps)
```

### analytics_db.booking_logs
```sql
- id (bigint, primary key)
- booking_id (bigint, foreign key)
- action (varchar) - created, updated, deleted, viewed
- status (varchar)
- old_data (json, nullable)
- new_data (json, nullable)
- ip_address (varchar)
- user_agent (varchar)
- created_at, updated_at (timestamps)
```

## 🧪 Testing

### Test API Endpoints

**Create Booking:**
```bash
curl -X POST http://127.0.0.1:8000/api/v1/bookings \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "customer_name": "John Doe",
    "booking_date": "2024-12-25T10:00:00",
    "status": "pending",
    "site_id": 1
  }'
```

**List Bookings:**
```bash
curl http://127.0.0.1:8000/api/v1/bookings
```

**Get Analytics:**
```bash
curl http://127.0.0.1:8000/api/v1/analytics/bookings
```

## 🛠️ Development

### Backend Commands
```bash
# Run migrations
php artisan migrate

# Clear cache
php artisan config:clear
php artisan cache:clear
php artisan route:clear

# Generate app key
php artisan key:generate
```

### Frontend Commands
```bash
# Development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Lint code
npm run lint
```

## 🔒 Security Features

- Input validation on all endpoints
- SQL injection prevention (using Eloquent ORM)
- CSRF protection (Laravel built-in)
- XSS prevention (React auto-escaping)
- Error handling without exposing sensitive information
- Database connection error handling

## 📝 License

This project is created for technical screening purposes.

## 👤 Author

Louis Charles Assignment - Technical Screening Project

## 🙏 Acknowledgments

- Laravel Framework
- Next.js Team
- React Community
