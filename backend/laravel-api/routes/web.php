<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return response()->json([
        'message' => 'Booking Management API',
        'version' => '1.0',
        'endpoints' => [
            'GET /api/v1/bookings' => 'List all bookings',
            'POST /api/v1/bookings' => 'Create a new booking',
            'GET /api/v1/bookings/{id}' => 'Get booking details',
            'PUT /api/v1/bookings/{id}' => 'Update booking',
            'DELETE /api/v1/bookings/{id}' => 'Delete booking',
            'GET /api/v1/analytics/bookings' => 'Get booking analytics',
        ],
    ]);
});

