<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateBookingRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'email' => 'sometimes|required|email|max:255',
            'customer_name' => 'nullable|string|max:255',
            'booking_date' => 'sometimes|required|date',
            'status' => 'nullable|string|in:pending,confirmed,cancelled',
            'site_id' => 'nullable|integer|min:1',
            'notes' => 'nullable|string|max:1000',
        ];
    }
}

