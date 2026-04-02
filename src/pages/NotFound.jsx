import { Link } from 'react-router-dom';

export default function NotFound() {
    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
            <h1 className="text-9xl font-bold text-gray-200">404</h1>
            <h2 className="text-3xl font-bold text-gray-800 mt-4">Page Not Found</h2>
            <p className="text-gray-600 mt-2 mb-8">The page you are looking for might have been removed or is temporarily unavailable.</p>
            <Link to="/" className="bg-primary text-white px-6 py-3 rounded-md font-medium hover:bg-red-700 transition shadow-md">
                Go to Homepage
            </Link>
        </div>
    );
}
