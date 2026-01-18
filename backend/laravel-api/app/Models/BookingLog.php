<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class BookingLog extends Model
{
    protected $connection = 'analytics';

    protected $table = 'booking_logs';

    protected $fillable = [
        'booking_id',
        'action',
        'status',
        'old_data',
        'new_data',
        'ip_address',
        'user_agent',
    ];

    protected $casts = [
        'old_data' => 'array',
        'new_data' => 'array',
    ];
}

