<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreBookingRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'email' => 'required|email|max:255',
            'customer_name' => 'nullable|string|max:255',
            'booking_date' => 'required|date|after:now',
            'status' => 'nullable|string|in:pending,confirmed,cancelled',
            'site_id' => 'nullable|integer|min:1',
            'notes' => 'nullable|string|max:1000',
        ];
    }
}

