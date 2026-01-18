# Architecture & Design Documentation

This document explains how the Booking Management System works, its architecture, design decisions, and the technologies used.

## 🏗️ System Architecture

### High-Level Overview

```
┌─────────────────┐         HTTP/REST API         ┌─────────────────┐
│                 │ ◄─────────────────────────────► │                 │
│  Next.js        │                                 │  Laravel API    │
│  Frontend       │                                 │  Backend        │
│  (Port 3000)    │                                 │  (Port 8000)    │
│                 │                                 │                 │
└─────────────────┘                                 └────────┬────────┘
                                                              │
                                                              │ Eloquent ORM
                                                              │
                                    ┌─────────────────────────┴──────────┐
                                    │                                      │
                           ┌────────▼────────┐                ┌──────────▼─────────┐
                           │                 │                │                     │
                           │   main_db       │                │   analytics_db      │
                           │   (MySQL)       │                │   (MySQL)           │
                           │                 │                │                     │
                           │ - bookings      │                │ - booking_logs      │
                           │ - migrations    │                │                     │
                           └─────────────────┘                └─────────────────────┘
```

## 📦 Technology Stack Explained

### Backend: Laravel 10

**Why Laravel?**
- **Eloquent ORM**: Provides an elegant, ActiveRecord-style ORM that makes database operations intuitive
- **Built-in Features**: Authentication, validation, routing, middleware, and more out of the box
- **Security**: Built-in protection against SQL injection, XSS, CSRF attacks
- **RESTful API**: Easy to create REST APIs with resource controllers
- **Migrations**: Version-controlled database schema management

**Key Laravel Components Used:**

1. **Models (Eloquent)**
   - `Booking` model: Represents booking data
   - `BookingLog` model: Represents analytics/logging data
   - Automatic timestamps, relationships, and data casting

2. **Controllers**
   - `BookingController`: Handles HTTP requests for bookings
   - `AnalyticsController`: Handles analytics requests
   - Separation of concerns: Controllers handle HTTP, Models handle data

3. **Form Requests**
   - `StoreBookingRequest`: Validates booking creation
   - `UpdateBookingRequest`: Validates booking updates
   - Automatic validation before controller methods execute

4. **Migrations**
   - Database schema defined as code
   - Version controlled and repeatable
   - Can rollback if needed

5. **Middleware**
   - CORS handling
   - Request throttling
   - Session management

### Frontend: Next.js 15

**Why Next.js?**
- **React Framework**: Built on React, the most popular UI library
- **Server-Side Rendering**: Better SEO and initial load performance
- **File-based Routing**: Easy to understand routing structure
- **API Routes**: Can create API endpoints if needed
- **TypeScript Support**: Type safety for better code quality

**Key Next.js Features Used:**

1. **App Router** (Next.js 13+)
   - File-based routing in `app/` directory
   - Server and client components
   - Layouts and nested routes

2. **React Hooks**
   - `useState`: Component state management
   - `useEffect`: Side effects and data fetching
   - Custom hooks for reusable logic

3. **React Hook Form**
   - Form state management
   - Built-in validation
   - Better performance than controlled inputs

4. **Tailwind CSS**
   - Utility-first CSS framework
   - Rapid UI development
   - Responsive design utilities

## 🔄 Request Flow

### Creating a Booking

```
1. User fills form in Frontend (React)
   ↓
2. Form submits → POST /api/v1/bookings
   ↓
3. Laravel Route → routes/api.php
   ↓
4. Middleware → CORS, Throttling
   ↓
5. Controller → BookingController@store
   ↓
6. Form Request → StoreBookingRequest (validates data)
   ↓
7. Model → Booking::create() (Eloquent ORM)
   ↓
8. Database → INSERT INTO bookings
   ↓
9. Logging → Booking::logAction() → INSERT INTO booking_logs
   ↓
10. Response → JSON with created booking
   ↓
11. Frontend → Updates UI, shows success message
```

### Reading Bookings

```
1. User visits dashboard or clicks refresh
   ↓
2. Frontend → GET /api/v1/bookings?page=1&per_page=15
   ↓
3. Laravel Route → routes/api.php
   ↓
4. Controller → BookingController@index
   ↓
5. Query Builder → Booking::query() with filters
   ↓
6. Pagination → Laravel paginator
   ↓
7. Database → SELECT with LIMIT/OFFSET
   ↓
8. Response → JSON with paginated data
   ↓
9. Frontend → Renders booking list
```

## 🗄️ Database Design

### Multi-Database Architecture

**Why Two Databases?**

1. **Separation of Concerns**
   - Main data (bookings) separate from analytics
   - Can scale independently
   - Analytics queries don't affect main database performance

2. **Data Isolation**
   - Analytics data can be archived/cleaned without affecting bookings
   - Different backup strategies possible
   - Compliance: Can handle analytics data differently

### Database Schema

#### main_db.bookings

```sql
CREATE TABLE bookings (
    id BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
    email VARCHAR(255) NOT NULL,
    customer_name VARCHAR(255) NULL,
    booking_date DATETIME NOT NULL,
    status VARCHAR(255) NOT NULL DEFAULT 'pending',
    site_id INT NOT NULL DEFAULT 1,
    notes TEXT NULL,
    created_at TIMESTAMP NULL,
    updated_at TIMESTAMP NULL,
    
    INDEX idx_status_date (status, booking_date),
    INDEX idx_email (email)
);
```

**Design Decisions:**
- `email` is required (unique identifier for customer)
- `customer_name` is nullable (email might be enough)
- `booking_date` is DATETIME (allows time specification)
- `status` has default 'pending' (new bookings start pending)
- Indexes on `status` and `email` for faster queries

#### analytics_db.booking_logs

```sql
CREATE TABLE booking_logs (
    id BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
    booking_id BIGINT UNSIGNED NOT NULL,
    action VARCHAR(50) NOT NULL,
    status VARCHAR(50) NULL,
    old_data JSON NULL,
    new_data JSON NULL,
    ip_address VARCHAR(45) NULL,
    user_agent VARCHAR(255) NULL,
    created_at TIMESTAMP NULL,
    updated_at TIMESTAMP NULL
);
```

**Design Decisions:**
- `old_data` and `new_data` as JSON (flexible, stores any structure)
- `ip_address` VARCHAR(45) (supports IPv6)
- No foreign key constraint (cross-database FK not supported in MySQL)
- Tracks all CRUD operations: created, updated, deleted, viewed

## 🔐 Security Features

### Backend Security

1. **SQL Injection Prevention**
   - Uses Eloquent ORM (parameterized queries)
   - Never concatenates user input into SQL
   - Example: `Booking::where('email', $email)` is safe

2. **Input Validation**
   - Form Requests validate all input
   - Rules: required, email format, date format, etc.
   - Invalid requests rejected before reaching controller

3. **Error Handling**
   - Database errors return 503 (Service Unavailable)
   - Doesn't expose database structure or credentials
   - Generic error messages for users

4. **CORS Configuration**
   - Allows frontend origin
   - Prevents unauthorized cross-origin requests

### Frontend Security

1. **XSS Prevention**
   - React automatically escapes content
   - No `dangerouslySetInnerHTML` used
   - Input sanitization

2. **Type Safety**
   - TypeScript catches type errors
   - Interfaces define expected data shapes
   - Compile-time error checking

## 📊 Data Flow Patterns

### CRUD Operations

**Create (POST)**
```php
// Controller receives validated data
$booking = Booking::create($request->validated());
// Eloquent handles INSERT
$booking->logAction('created', null, $booking->toArray());
// Logs to analytics database
return response()->json($booking, 201);
```

**Read (GET)**
```php
// Query builder for flexibility
$query = Booking::query();
// Add filters dynamically
if ($request->has('status')) {
    $query->where('status', $request->status);
}
// Pagination built-in
$bookings = $query->paginate(15);
return response()->json($bookings);
```

**Update (PUT)**
```php
$booking = Booking::findOrFail($id);
$oldData = $booking->toArray(); // Save before update
$booking->update($request->validated());
$booking->logAction('updated', $oldData, $booking->toArray());
return response()->json($booking);
```

**Delete (DELETE)**
```php
$booking = Booking::findOrFail($id);
$oldData = $booking->toArray();
$booking->logAction('deleted', $oldData, null);
$booking->delete();
return response()->json(['message' => 'Deleted']);
```

### Logging Pattern

Every booking action automatically logs to analytics database:

```php
// In Booking model
public function logAction(string $action, ?array $oldData = null, ?array $newData = null): void
{
    BookingLog::create([
        'booking_id' => $this->id,
        'action' => $action, // 'created', 'updated', 'deleted', 'viewed'
        'status' => $this->status,
        'old_data' => $oldData, // JSON of previous state
        'new_data' => $newData, // JSON of new state
        'ip_address' => request()->ip(),
        'user_agent' => request()->userAgent(),
    ]);
}
```

**Benefits:**
- Audit trail of all changes
- Can reconstruct history
- Track who/what made changes
- Analytics on user behavior

## 🎨 Frontend Architecture

### Component Structure

```
app/
├── layout.tsx          # Root layout (wraps all pages)
├── page.tsx            # Dashboard home page
└── bookings/
    ├── page.tsx        # Booking list page
    ├── new/
    │   └── page.tsx    # Create booking page
    └── [id]/
        └── edit/
            └── page.tsx # Edit booking page

components/
├── Navigation.tsx      # Top navigation bar
├── Toast.tsx           # Notification component
├── ConfirmDialog.tsx   # Delete confirmation
└── LoadingSkeleton.tsx # Loading state UI

lib/
└── api.ts              # API client functions
```

### State Management

**No Redux/Context Needed:**
- React Hook Form manages form state
- Server state fetched with `useEffect`
- Simple state with `useState` for UI state
- No complex global state required

**Data Fetching Pattern:**
```typescript
const [bookings, setBookings] = useState<Booking[]>([]);
const [loading, setLoading] = useState(true);

useEffect(() => {
  async function fetchData() {
    try {
      const data = await getBookings({ page: 1 });
      setBookings(data.data);
    } catch (error) {
      // Handle error
    } finally {
      setLoading(false);
    }
  }
  fetchData();
}, []);
```

## 🔧 Key Design Decisions

### 1. Why Separate Databases?

**Problem:** Analytics queries can be heavy and slow down main operations.

**Solution:** Separate databases allow:
- Independent scaling
- Different backup strategies
- Analytics queries don't block booking operations
- Can archive old analytics data easily

### 2. Why JSON for Log Data?

**Problem:** Log structure might change, need flexibility.

**Solution:** JSON columns (`old_data`, `new_data`) allow:
- Store any structure without schema changes
- Easy to query with MySQL JSON functions
- Can log complex nested data
- No migration needed for new fields

### 3. Why Form Requests?

**Problem:** Validation logic scattered in controllers.

**Solution:** Laravel Form Requests provide:
- Centralized validation rules
- Automatic error responses
- Reusable validation logic
- Cleaner controllers

### 4. Why Eloquent ORM?

**Problem:** Raw SQL is error-prone and insecure.

**Solution:** Eloquent provides:
- SQL injection protection
- Readable, maintainable code
- Relationships and eager loading
- Automatic timestamps

### 5. Why Next.js App Router?

**Problem:** Need modern React with good performance.

**Solution:** Next.js App Router provides:
- Server components (better performance)
- File-based routing (easy to understand)
- Built-in optimizations
- TypeScript support

## 🚀 Performance Considerations

### Backend

1. **Database Indexes**
   - Indexed `status` and `booking_date` for fast filtering
   - Indexed `email` for quick lookups

2. **Pagination**
   - Never loads all records at once
   - Default 15 items per page
   - Reduces memory usage

3. **Query Optimization**
   - Uses Eloquent query builder (optimized SQL)
   - Eager loading for relationships (if added)
   - Only selects needed columns

### Frontend

1. **Code Splitting**
   - Next.js automatically splits code
   - Only loads needed JavaScript
   - Faster initial page load

2. **Server Components**
   - Renders on server when possible
   - Reduces client-side JavaScript
   - Better SEO

3. **Optimistic Updates**
   - UI updates immediately
   - Shows loading states
   - Handles errors gracefully

## 📝 Code Organization Principles

### Backend (Laravel)

- **MVC Pattern**: Models, Views (JSON), Controllers
- **Single Responsibility**: Each class has one job
- **DRY**: Don't Repeat Yourself (reusable code)
- **Separation of Concerns**: Validation separate from logic

### Frontend (Next.js)

- **Component-Based**: Reusable UI components
- **Separation**: API calls in `lib/`, UI in `components/`
- **Type Safety**: TypeScript interfaces
- **Error Boundaries**: Graceful error handling

## 🔄 API Design Principles

### RESTful Conventions

- **GET** `/api/v1/bookings` - List (with pagination)
- **POST** `/api/v1/bookings` - Create
- **GET** `/api/v1/bookings/{id}` - Read one
- **PUT** `/api/v1/bookings/{id}` - Update
- **DELETE** `/api/v1/bookings/{id}` - Delete

### Response Format

**Success:**
```json
{
  "id": 1,
  "email": "user@example.com",
  "customer_name": "John Doe",
  "booking_date": "2024-12-25T10:00:00.000000Z",
  "status": "pending",
  ...
}
```

**Error:**
```json
{
  "error": "Database connection error",
  "message": "Unable to connect to database.",
  "status": 503
}
```

**Pagination:**
```json
{
  "data": [...],
  "current_page": 1,
  "per_page": 15,
  "total": 100,
  "last_page": 7,
  ...
}
```

## 🎓 Learning Resources

### Laravel
- Official Docs: https://laravel.com/docs
- Eloquent ORM: https://laravel.com/docs/eloquent
- Form Requests: https://laravel.com/docs/validation#form-request-validation

### Next.js
- Official Docs: https://nextjs.org/docs
- App Router: https://nextjs.org/docs/app
- React: https://react.dev

### MySQL
- JSON Functions: https://dev.mysql.com/doc/refman/8.0/en/json-functions.html
- Indexes: https://dev.mysql.com/doc/refman/8.0/en/mysql-indexes.html

## 🔮 Future Enhancements

Potential improvements:

1. **Authentication**
   - User login/registration
   - API tokens (Laravel Sanctum)
   - Role-based access control

2. **Real-time Updates**
   - WebSockets for live updates
   - Server-Sent Events
   - Push notifications

3. **Advanced Analytics**
   - Dashboard with charts
   - Export to CSV/PDF
   - Scheduled reports

4. **Testing**
   - Unit tests for models
   - Feature tests for API
   - E2E tests for frontend

5. **Deployment**
   - Docker containers
   - CI/CD pipeline
   - Production optimizations

---

This architecture provides a solid foundation for a booking management system that is secure, scalable, and maintainable.

