import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useDispatch, useSelector } from 'react-redux';
import { selectBus } from '../store/slices/bookingSlice';
import SeatMap from '../components/SeatMap';

export default function BusDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { selectedSeats } = useSelector(state => state.booking);

    const [bus, setBus] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get(`/api/bus/${id}`)
            .then(res => {
                setBus(res.data);
                dispatch(selectBus(res.data)); // Ensure bus is in store
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, [id, dispatch]);

    const handleProceed = () => {
        if (selectedSeats.length === 0) return alert('Please select at least one seat');
        navigate('/checkout');
    };

    if (loading) return <div className="p-8 text-center">Loading bus details...</div>;
    if (!bus) return <div className="p-8 text-center">Bus not found</div>;

    return (
        <div className="flex flex-col lg:flex-row gap-6">
            <div className="flex-1">
                <div className="bg-white p-6 rounded-lg shadow mb-4">
                    <h1 className="text-2xl font-bold mb-2">{bus.operator}</h1>
                    <p className="text-gray-600">{bus.type} | {bus.depart} - {bus.arrive}</p>
                    <div className="mt-4 flex gap-4 text-sm text-gray-500">
                        <span>{bus.rating} ★</span>
                        <span>•</span>
                        <span>{bus.duration}</span>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow mb-4">
                    <h2 className="text-xl font-bold mb-4">Select Seats</h2>
                    <SeatMap seats={bus.seats} />
                </div>

                <div className="bg-white p-6 rounded-lg shadow">
                    <h3 className="font-bold mb-2">Policies</h3>
                    <p className="text-sm text-gray-600">Cancellation: {bus.cancellationPolicy}</p>
                </div>
            </div>

            <div className="w-full lg:w-1/3">
                <div className="bg-white p-6 rounded-lg shadow sticky top-20">
                    <h3 className="text-lg font-bold mb-4">Booking Summary</h3>
                    <div className="space-y-2 mb-4">
                        <div className="flex justify-between">
                            <span>Seats</span>
                            <span className="font-medium">{selectedSeats.map(s => s.label).join(', ') || '-'}</span>
                        </div>
                        <div className="flex justify-between text-lg font-bold border-t pt-2">
                            <span>Total Amount</span>
                            <span>₹{selectedSeats.reduce((sum, s) => sum + s.price, 0)}</span>
                        </div>
                    </div>

                    <button
                        onClick={handleProceed}
                        disabled={selectedSeats.length === 0}
                        className="w-full bg-primary text-white py-3 rounded font-bold disabled:bg-gray-300 disabled:cursor-not-allowed hover:bg-red-700 transition shadow-md"
                    >
                        PROCEED TO BOOK
                    </button>
                </div>
            </div>
        </div>
    );
}
