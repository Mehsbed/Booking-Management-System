<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreBookingRequest;
use App\Http\Requests\UpdateBookingRequest;
use App\Models\Booking;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Database\QueryException;
use PDOException;

class BookingController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        try {
            $query = Booking::query();

        if ($request->has('status')) {
            $query->where('status', $request->status);
        }

        if ($request->has('site_id')) {
            $query->where('site_id', $request->site_id);
        }

        if ($request->has('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('email', 'like', "%{$search}%")
                  ->orWhere('customer_name', 'like', "%{$search}%");
            });
        }

        $sortBy = $request->get('sort_by', 'booking_date');
        $sortOrder = $request->get('sort_order', 'desc');
        $query->orderBy($sortBy, $sortOrder);

        $perPage = $request->get('per_page', 15);
        $bookings = $query->paginate($perPage);

        return response()->json($bookings);
        } catch (QueryException $e) {
            return response()->json([
                'error' => 'Database connection error',
                'message' => 'Unable to connect to database. Please check your database configuration.',
                'status' => 503
            ], 503);
        } catch (PDOException $e) {
            return response()->json([
                'error' => 'Database error',
                'message' => 'Database connection failed. Please ensure MySQL is running and credentials are correct.',
                'status' => 503
            ], 503);
        } catch (\Exception $e) {
            return response()->json([
                'error' => 'Server error',
                'message' => $e->getMessage(),
                'status' => 500
            ], 500);
        }
    }

    public function store(StoreBookingRequest $request): JsonResponse
    {
        try {
            $booking = Booking::create($request->validated());
            $booking->logAction('created', null, $booking->toArray());

            return response()->json($booking, 201);
        } catch (QueryException $e) {
            return response()->json([
                'error' => 'Database error',
                'message' => 'Unable to save booking. Database connection issue.',
                'status' => 503
            ], 503);
        }
    }

    public function show(int $id): JsonResponse
    {
        $booking = Booking::findOrFail($id);
        $booking->logAction('viewed');

        return response()->json($booking);
    }

    public function update(UpdateBookingRequest $request, int $id): JsonResponse
    {
        $booking = Booking::findOrFail($id);
        $oldData = $booking->toArray();

        $booking->update($request->validated());
        $booking->refresh();

        $booking->logAction('updated', $oldData, $booking->toArray());

        return response()->json($booking);
    }

    public function destroy(int $id): JsonResponse
    {
        $booking = Booking::findOrFail($id);
        $oldData = $booking->toArray();

        $booking->logAction('deleted', $oldData, null);
        $booking->delete();

        return response()->json(['message' => 'Booking deleted successfully'], 200);
    }
}

