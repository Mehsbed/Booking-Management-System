const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1';

export interface Booking {
  id: number;
  email: string;
  customer_name?: string;
  booking_date: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  site_id: number;
  notes?: string;
  created_at: string;
  updated_at: string;
}

export interface BookingListResponse {
  data: Booking[];
  current_page: number;
  per_page: number;
  total: number;
  last_page: number;
}

async function fetchAPI(endpoint: string, options: RequestInit = {}) {
  try {
    const response = await fetch(`${API_URL}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ 
        message: `HTTP ${response.status}: ${response.statusText}` 
      }));
      throw new Error(error.message || `API request failed with status ${response.status}`);
    }

    return response.json();
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error('Network error: Could not connect to API. Make sure the backend is running.');
  }
}

export async function getBookings(params?: {
  status?: string;
  search?: string;
  page?: number;
  per_page?: number;
  sort_by?: string;
  sort_order?: string;
}): Promise<BookingListResponse> {
  const queryParams = new URLSearchParams();
  if (params?.status) queryParams.append('status', params.status);
  if (params?.search) queryParams.append('search', params.search);
  if (params?.page) queryParams.append('page', params.page.toString());
  if (params?.per_page) queryParams.append('per_page', params.per_page.toString());
  if (params?.sort_by) queryParams.append('sort_by', params.sort_by);
  if (params?.sort_order) queryParams.append('sort_order', params.sort_order);

  return fetchAPI(`/bookings?${queryParams.toString()}`);
}

export async function getBooking(id: number): Promise<Booking> {
  return fetchAPI(`/bookings/${id}`);
}

export async function createBooking(data: Partial<Booking>): Promise<Booking> {
  return fetchAPI('/bookings', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function updateBooking(id: number, data: Partial<Booking>): Promise<Booking> {
  return fetchAPI(`/bookings/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });
}

export async function deleteBooking(id: number): Promise<void> {
  return fetchAPI(`/bookings/${id}`, {
    method: 'DELETE',
  });
}

export async function getAnalytics() {
  return fetchAPI('/analytics/bookings');
}

