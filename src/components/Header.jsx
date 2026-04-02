import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../store/slices/authSlice';
import { UserCircleIcon } from '@heroicons/react/24/outline';

export default function Header() {
    const { user, isAuthenticated } = useSelector(state => state.auth);
    const dispatch = useDispatch();

    return (
        <header className="bg-white shadow-sm sticky top-0 z-50">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <Link to="/" className="text-2xl font-bold text-primary flex items-center gap-2">
                    <span>🚌</span> GSV Bus Booking
                </Link>

                <nav className="flex items-center gap-6">
                    <Link to="/bookings" className="text-gray-600 hover:text-primary font-medium">
                        My Bookings
                    </Link>

                    {isAuthenticated ? (
                        <div className="flex items-center gap-2">
                            <UserCircleIcon className="h-6 w-6 text-gray-500" />
                            <Link to="/profile" className="font-medium text-gray-700 hover:text-primary">{user?.name}</Link>
                            <button onClick={() => dispatch(logout())} className="text-sm text-red-500 hover:underline ml-2">
                                Logout
                            </button>
                        </div>
                    ) : (
                        <Link to="/login" className="bg-primary text-white px-4 py-2 rounded-md font-medium hover:bg-red-600 transition shadow-md">
                            Login
                        </Link>
                    )}
                </nav>
            </div>
        </header>
    );
}
