<?php

use App\Http\Controllers\AnalyticsController;
use App\Http\Controllers\BookingController;
use Illuminate\Support\Facades\Route;

Route::prefix('v1')->group(function () {
    Route::apiResource('bookings', BookingController::class);
    Route::get('analytics/bookings', [AnalyticsController::class, 'getBookingAnalytics']);
});

