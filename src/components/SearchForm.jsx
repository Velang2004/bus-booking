import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setSearchParams } from '../store/slices/searchSlice';
import { CalendarIcon, MapPinIcon } from '@heroicons/react/24/outline';
import axios from 'axios';

export default function SearchForm() {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const [cities, setCities] = useState([]);
    const [from, setFrom] = useState('');
    const [to, setTo] = useState('');
    const [date, setDate] = useState('');

    useEffect(() => {
        axios.get('/api/cities')
            .then(res => setCities(res.data))
            .catch(err => console.error("Failed to fetch cities", err));
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!from || !to || !date) return alert('Please fill all fields');
        if (from === to) return alert('Source and Destination cannot be same');

        dispatch(setSearchParams({ from, to, date, passengers: 1 }));
        navigate(`/search?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}&date=${date}`);
    };

    return (
        <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-4 p-4 items-center">
            <div className="flex-1 w-full relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <MapPinIcon className="h-5 w-5 text-gray-400 group-focus-within:text-primary" />
                </div>
                <input
                    list="cities"
                    type="text"
                    placeholder="From"
                    className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary sm:text-sm transition"
                    value={from}
                    onChange={e => setFrom(e.target.value)}
                />
            </div>

            <div className="flex-1 w-full relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <MapPinIcon className="h-5 w-5 text-gray-400 group-focus-within:text-primary" />
                </div>
                <input
                    list="cities"
                    type="text"
                    placeholder="To"
                    className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary sm:text-sm transition"
                    value={to}
                    onChange={e => setTo(e.target.value)}
                />
            </div>

            <div className="flex-1 w-full relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <CalendarIcon className="h-5 w-5 text-gray-400 group-focus-within:text-primary" />
                </div>
                <input
                    type="date"
                    className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary sm:text-sm transition"
                    value={date}
                    min={new Date().toISOString().split('T')[0]}
                    onChange={e => setDate(e.target.value)}
                />
            </div>

            <datalist id="cities">
                {cities.map(city => (
                    <option key={city.id} value={city.name} />
                ))}
            </datalist>

            <button
                type="submit"
                className="w-full md:w-auto bg-primary text-white font-bold py-3 px-8 rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary shadow-md transition transform hover:scale-105"
            >
                SEARCH
            </button>
        </form>
    );
}
