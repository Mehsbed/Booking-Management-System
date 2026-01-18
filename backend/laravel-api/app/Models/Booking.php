<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Booking extends Model
{
    use HasFactory;

    protected $fillable = [
        'email',
        'customer_name',
        'booking_date',
        'status',
        'site_id',
        'notes',
    ];

    protected $casts = [
        'booking_date' => 'datetime',
    ];

    public function logAction(string $action, ?array $oldData = null, ?array $newData = null): void
    {
        \App\Models\BookingLog::create([
            'booking_id' => $this->id,
            'action' => $action,
            'status' => $this->status,
            'old_data' => $oldData,
            'new_data' => $newData,
            'ip_address' => request()->ip(),
            'user_agent' => request()->userAgent(),
        ]);
    }
}

