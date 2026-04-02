import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useForm, useFieldArray } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import axios from 'axios';
import { setBookingSuccess } from '../store/slices/bookingSlice';

const schema = yup.object().shape({
    passengers: yup.array().of(
        yup.object().shape({
            name: yup.string().required('Name is required'),
            age: yup.number().required('Age is required').min(1).max(120),
            gender: yup.string().required('Gender is required'),
        })
    ),
    email: yup.string().email('Invalid email').required('Email is required'),
    phone: yup.string().matches(/^[0-9]{10}$/, 'Invalid phone number').required('Phone is required'),
});

export default function Checkout() {
    const { selectedSeats, selectedBus } = useSelector(state => state.booking);
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [isProcessing, setIsProcessing] = useState(false);

    const { register, control, handleSubmit, formState: { errors } } = useForm({
        resolver: yupResolver(schema),
        defaultValues: {
            passengers: selectedSeats.map(() => ({ name: '', age: '', gender: '' })),
            email: '',
            phone: ''
        }
    });

    const { fields } = useFieldArray({
        control,
        name: "passengers"
    });

    if (!selectedBus || selectedSeats.length === 0) {
        return <div className="p-8 text-center">No seats selected. <button onClick={() => navigate('/')} className="text-primary underline">Go Home</button></div>;
    }

    const onSubmit = async (data) => {
        setIsProcessing(true);
        try {
            // Mock hold call
            const holdRes = await axios.post('/api/hold', { busId: selectedBus.busId, seats: selectedSeats });

            // Mock book call
            const bookRes = await axios.post('/api/book', {
                holdId: holdRes.data.holdId,
                passengers: data.passengers,
                contact: { email: data.email, phone: data.phone }
            });

            dispatch(setBookingSuccess(bookRes.data.bookingId));

            // Save to local storage for demo
            const existingBookings = JSON.parse(localStorage.getItem('bookings') || '[]');
            existingBookings.push({
                bookingId: bookRes.data.bookingId,
                bus: selectedBus,
                seats: selectedSeats,
                date: new Date().toISOString(),
                amount: selectedSeats.reduce((sum, s) => sum + s.price, 0),
                status: 'Confirmed'
            });
            localStorage.setItem('bookings', JSON.stringify(existingBookings));

            navigate(`/booking/success/${bookRes.data.bookingId}`);
        } catch (error) {
            console.error(error);
            alert('Booking failed. Please try again.');
        } finally {
            setIsProcessing(false);
        }
    };

    const totalAmount = selectedSeats.reduce((sum, s) => sum + s.price, 0);

    return (
        <div className="flex flex-col lg:flex-row gap-6">
            <div className="flex-1">
                <h1 className="text-2xl font-bold mb-6">Passenger Details</h1>

                <form id="checkout-form" onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    <div className="bg-white p-6 rounded-lg shadow space-y-6">
                        {fields.map((field, index) => (
                            <div key={field.id} className="border-b pb-4 last:border-0 last:pb-0">
                                <h3 className="font-bold mb-3 text-gray-700">
                                    Passenger {index + 1} <span className="text-sm font-normal text-gray-500">(Seat {selectedSeats[index].label})</span>
                                </h3>
                                <div className="grid md:grid-cols-3 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Name</label>
                                        <input
                                            {...register(`passengers.${index}.name`)}
                                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
                                        />
                                        <p className="text-red-500 text-xs mt-1">{errors.passengers?.[index]?.name?.message}</p>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Age</label>
                                        <input
                                            type="number"
                                            {...register(`passengers.${index}.age`)}
                                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
                                        />
                                        <p className="text-red-500 text-xs mt-1">{errors.passengers?.[index]?.age?.message}</p>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Gender</label>
                                        <select
                                            {...register(`passengers.${index}.gender`)}
                                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
                                        >
                                            <option value="">Select</option>
                                            <option value="Male">Male</option>
                                            <option value="Female">Female</option>
                                            <option value="Other">Other</option>
                                        </select>
                                        <p className="text-red-500 text-xs mt-1">{errors.passengers?.[index]?.gender?.message}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="bg-white p-6 rounded-lg shadow">
                        <h3 className="font-bold mb-4 text-gray-700">Contact Information</h3>
                        <div className="grid md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Email ID</label>
                                <input
                                    {...register('email')}
                                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
                                    placeholder="ticket@example.com"
                                />
                                <p className="text-red-500 text-xs mt-1">{errors.email?.message}</p>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Phone Number</label>
                                <input
                                    {...register('phone')}
                                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
                                    placeholder="9876543210"
                                />
                                <p className="text-red-500 text-xs mt-1">{errors.phone?.message}</p>
                            </div>
                        </div>
                    </div>
                </form>
            </div>

            <div className="w-full lg:w-1/3">
                <div className="bg-white p-6 rounded-lg shadow sticky top-20">
                    <h3 className="text-lg font-bold mb-4">Fare Details</h3>
                    <div className="space-y-2 mb-4 text-sm">
                        <div className="flex justify-between">
                            <span>Base Fare</span>
                            <span>₹{totalAmount}</span>
                        </div>
                        <div className="flex justify-between">
                            <span>Tax</span>
                            <span>₹{Math.round(totalAmount * 0.05)}</span>
                        </div>
                        <div className="flex justify-between text-lg font-bold border-t pt-2 mt-2">
                            <span>Total Payable</span>
                            <span>₹{totalAmount + Math.round(totalAmount * 0.05)}</span>
                        </div>
                    </div>

                    <button
                        type="submit"
                        form="checkout-form"
                        disabled={isProcessing}
                        className="w-full bg-primary text-white py-3 rounded font-bold disabled:bg-gray-400 hover:bg-red-700 transition shadow-md"
                    >
                        {isProcessing ? 'PROCESSING...' : 'PAY & BOOK'}
                    </button>
                </div>
            </div>
        </div>
    );
}
