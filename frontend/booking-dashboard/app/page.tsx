'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getBookings, getAnalytics, Booking } from '@/lib/api';
import LoadingSkeleton from '@/components/LoadingSkeleton';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function Dashboard() {
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    confirmed: 0,
    cancelled: 0,
  });
  const [recentBookings, setRecentBookings] = useState<Booking[]>([]);
  const [chartData, setChartData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const [allBookingsResponse, recentBookingsResponse, analytics] = await Promise.all([
          getBookings({ per_page: 1000 }),
          getBookings({ per_page: 5 }),
          getAnalytics(),
        ]);

        const allBookings = allBookingsResponse.data;
        const total = allBookingsResponse.total;

        setStats({
          total,
          pending: allBookings.filter((b) => b.status === 'pending').length,
          confirmed: allBookings.filter((b) => b.status === 'confirmed').length,
          cancelled: allBookings.filter((b) => b.status === 'cancelled').length,
        });

        setRecentBookings(recentBookingsResponse.data);

        if (analytics && analytics.by_status) {
          setChartData(
            Object.entries(analytics.by_status).map(([status, count]) => ({
              status,
              count,
            }))
          );
        } else {
          setChartData([]);
        }
      } catch (error) {
        console.error('Failed to load dashboard data:', error);
        setStats({ total: 0, pending: 0, confirmed: 0, cancelled: 0 });
        setRecentBookings([]);
        setChartData([]);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen p-8">
        <div className="max-w-7xl mx-auto">
          <LoadingSkeleton />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 md:p-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Booking Dashboard</h1>
          <Link
            href="/bookings/new"
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            New Booking
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <StatCard label="Total Bookings" value={stats.total} />
          <StatCard label="Pending" value={stats.pending} color="yellow" />
          <StatCard label="Confirmed" value={stats.confirmed} color="green" />
          <StatCard label="Cancelled" value={stats.cancelled} color="red" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-4">Booking Status Distribution</h2>
            {chartData.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="status" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="count" fill="#3b82f6" />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-gray-500">No data available</p>
            )}
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-4">Recent Bookings</h2>
            {recentBookings.length > 0 ? (
              <div className="space-y-2">
                {recentBookings.map((booking) => (
                  <Link
                    key={booking.id}
                    href={`/bookings/${booking.id}/edit`}
                    className="block p-3 border rounded hover:bg-gray-50"
                  >
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="font-medium">{booking.customer_name || booking.email}</p>
                        <p className="text-sm text-gray-500">
                          {new Date(booking.booking_date).toLocaleDateString()}
                        </p>
                      </div>
                      <span
                        className={`px-2 py-1 text-xs rounded ${
                          booking.status === 'confirmed'
                            ? 'bg-green-100 text-green-800'
                            : booking.status === 'pending'
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {booking.status}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="text-gray-500">No recent bookings</p>
            )}
            <Link
              href="/bookings"
              className="mt-4 inline-block text-blue-500 hover:underline"
            >
              View all bookings →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({
  label,
  value,
  color = 'blue',
}: {
  label: string;
  value: number;
  color?: 'blue' | 'green' | 'yellow' | 'red';
}) {
  const colors = {
    blue: 'bg-blue-500',
    green: 'bg-green-500',
    yellow: 'bg-yellow-500',
    red: 'bg-red-500',
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <p className="text-gray-600 text-sm mb-2">{label}</p>
      <p className={`text-3xl font-bold ${colors[color]} text-white p-2 rounded`}>{value}</p>
    </div>
  );
}

