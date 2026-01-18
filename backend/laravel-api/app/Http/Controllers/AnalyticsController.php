<?php

namespace App\Http\Controllers;

use App\Models\BookingLog;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Database\QueryException;
use PDOException;

class AnalyticsController extends Controller
{
    public function getBookingAnalytics(Request $request): JsonResponse
    {
        try {
            $baseQuery = BookingLog::query();

        if ($request->has('start_date')) {
            $baseQuery->whereDate('created_at', '>=', $request->start_date);
        }

        if ($request->has('end_date')) {
            $baseQuery->whereDate('created_at', '<=', $request->end_date);
        }

        $totalLogs = (clone $baseQuery)->count();
        
        $byAction = (clone $baseQuery)
            ->selectRaw('action, COUNT(*) as count')
            ->groupBy('action')
            ->get()
            ->pluck('count', 'action');

        $byStatus = BookingLog::query()
            ->whereNotNull('status')
            ->selectRaw('status, COUNT(*) as count')
            ->groupBy('status')
            ->get()
            ->pluck('count', 'status');

        return response()->json([
            'total_logs' => $totalLogs,
            'by_action' => $byAction,
            'by_status' => $byStatus,
            'recent_logs' => (clone $baseQuery)
                ->orderBy('created_at', 'desc')
                ->limit(10)
                ->get(),
        ]);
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
        }
    }
}

