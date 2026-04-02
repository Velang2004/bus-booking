import { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { selectBus } from '../store/slices/bookingSlice';
import { StarIcon } from '@heroicons/react/24/solid';

export default function SearchResults() {
    const [searchParams] = useSearchParams();
    const [buses, setBuses] = useState([]);
    const [loading, setLoading] = useState(true);
    const dispatch = useDispatch();

    const from = searchParams.get('from');
    const to = searchParams.get('to');
    const date = searchParams.get('date');

    useEffect(() => {
        setLoading(true);
        axios.get(`/api/search?from=${from}&to=${to}&date=${date}`)
            .then(res => {
                setBuses(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, [from, to, date]);

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            </div>
        );
    }

    return (
        <div className="flex flex-col md:flex-row gap-6">
            {/* Filters Sidebar */}
            <div className="w-full md:w-1/4 bg-white p-4 rounded-lg shadow h-fit sticky top-20">
                <h3 className="font-bold text-lg mb-4">Filters</h3>
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Bus Type</label>
                        <div className="space-y-2">
                            <label className="flex items-center">
                                <input type="checkbox" className="rounded text-primary focus:ring-primary" />
                                <span className="ml-2 text-sm">AC</span>
                            </label>
                            <label className="flex items-center">
                                <input type="checkbox" className="rounded text-primary focus:ring-primary" />
                                <span className="ml-2 text-sm">Non-AC</span>
                            </label>
                            <label className="flex items-center">
                                <input type="checkbox" className="rounded text-primary focus:ring-primary" />
                                <span className="ml-2 text-sm">Sleeper</span>
                            </label>
                        </div>
                    </div>
                    <div className="pt-4 border-t">
                        <label className="block text-sm font-medium text-gray-700 mb-2">Price Range</label>
                        <input type="range" className="w-full accent-primary" />
                    </div>
                </div>
            </div>

            {/* Bus List */}
            <div className="flex-1 space-y-4">
                <div className="bg-white p-4 rounded-lg shadow mb-4 flex justify-between items-center">
                    <h2 className="text-xl font-bold">{buses.length} Buses found</h2>
                    <div className="text-gray-600">
                        {from} to {to} on {date}
                    </div>
                </div>

                {buses.map(bus => (
                    <div key={bus.busId} className="bg-white p-6 rounded-lg shadow hover:shadow-md transition border border-gray-100">
                        <div className="flex flex-col md:flex-row justify-between gap-4">
                            <div className="flex-1">
                                <h3 className="text-lg font-bold text-gray-800">{bus.operator}</h3>
                                <p className="text-sm text-gray-500 mb-2">{bus.type}</p>
                                <div className="flex items-center gap-4 mt-2">
                                    <div>
                                        <div className="text-xl font-semibold">{bus.depart}</div>
                                        <div className="text-xs text-gray-500">Departure</div>
                                    </div>
                                    <div className="text-gray-400 text-sm">--- {bus.duration} ---</div>
                                    <div>
                                        <div className="text-xl font-semibold">{bus.arrive}</div>
                                        <div className="text-xs text-gray-500">Arrival</div>
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-col items-end justify-between min-w-[150px]">
                                <div className="flex flex-col items-end">
                                    <div className="text-2xl font-bold text-gray-800">₹{bus.price}</div>
                                    <div className="text-xs text-green-600">{bus.availableSeatsCount} seats left</div>
                                </div>

                                <div className="flex items-center gap-1 bg-green-500 text-white px-2 py-1 rounded text-xs font-bold mb-2">
                                    <StarIcon className="h-3 w-3" /> {bus.rating}
                                </div>

                                <Link
                                    to={`/bus/${bus.busId}`}
                                    onClick={() => dispatch(selectBus(bus))}
                                    className="bg-primary text-white px-6 py-2 rounded font-medium hover:bg-red-700 transition shadow-sm"
                                >
                                    VIEW SEATS
                                </Link>
                            </div>
                        </div>

                        <div className="mt-4 pt-4 border-t border-gray-100 flex gap-4 text-sm text-gray-500">
                            {bus.amenities.map(amenity => (
                                <span key={amenity} className="capitalize flex items-center gap-1">
                                    • {amenity}
                                </span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
