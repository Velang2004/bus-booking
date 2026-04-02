import { useState, useEffect } from 'react';

export default function Bookings() {
    const [bookings, setBookings] = useState([]);

    useEffect(() => {
        const stored = JSON.parse(localStorage.getItem('bookings') || '[]');
        setBookings(stored.reverse());
    }, []);

    const cancelBooking = (id) => {
        if (!confirm('Are you sure you want to cancel?')) return;

        const updated = bookings.map(b => {
            if (b.bookingId === id) {
                return { ...b, status: 'Cancelled' };
            }
            return b;
        });

        setBookings(updated);
        localStorage.setItem('bookings', JSON.stringify(updated));
    };

    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-2xl font-bold mb-6">My Bookings</h1>

            {bookings.length === 0 ? (
                <div className="text-center py-12 text-gray-500 bg-white rounded-lg shadow">No bookings found.</div>
            ) : (
                <div className="space-y-4">
                    {bookings.map(booking => (
                        <div key={booking.bookingId} className="bg-white p-6 rounded-lg shadow border border-gray-100 hover:shadow-md transition">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h3 className="font-bold text-lg text-gray-800">{booking.bus.operator}</h3>
                                    <p className="text-sm text-gray-500">{booking.bus.type}</p>
                                </div>
                                <div className={`px-3 py-1 rounded-full text-xs font-bold ${booking.status === 'Confirmed' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                    {booking.status}
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-8 text-sm text-gray-700 mb-4 bg-gray-50 p-3 rounded">
                                <div>
                                    <div className="text-gray-500 text-xs uppercase tracking-wide">Date</div>
                                    <div className="font-medium">{new Date(booking.date).toLocaleDateString()}</div>
                                </div>
                                <div>
                                    <div className="text-gray-500 text-xs uppercase tracking-wide">Seats</div>
                                    <div className="font-medium">{booking.seats.map(s => s.label).join(', ')}</div>
                                </div>
                                <div>
                                    <div className="text-gray-500 text-xs uppercase tracking-wide">Amount</div>
                                    <div className="font-medium">₹{booking.amount}</div>
                                </div>
                                <div>
                                    <div className="text-gray-500 text-xs uppercase tracking-wide">Booking ID</div>
                                    <div className="font-medium">{booking.bookingId}</div>
                                </div>
                            </div>

                            {booking.status === 'Confirmed' && (
                                <div className="flex justify-end">
                                    <button
                                        onClick={() => cancelBooking(booking.bookingId)}
                                        className="text-red-500 text-sm font-medium hover:bg-red-50 px-3 py-1 rounded transition"
                                    >
                                        Cancel Booking
                                    </button>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
