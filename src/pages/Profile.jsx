import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';

export default function Profile() {
    const { user, isAuthenticated } = useSelector(state => state.auth);

    if (!isAuthenticated) {
        return <Navigate to="/login" />;
    }

    return (
        <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-md mt-8">
            <div className="flex items-center gap-6 mb-8">
                <div className="h-24 w-24 bg-gray-200 rounded-full flex items-center justify-center text-4xl text-gray-400">
                    {user.name.charAt(0)}
                </div>
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">{user.name}</h1>
                    <p className="text-gray-500">{user.email}</p>
                </div>
            </div>

            <div className="space-y-6">
                <div className="border-b pb-4">
                    <h2 className="text-lg font-semibold text-gray-700 mb-2">Personal Information</h2>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                            <span className="block text-gray-500">Full Name</span>
                            <span className="font-medium">{user.name}</span>
                        </div>
                        <div>
                            <span className="block text-gray-500">Email Address</span>
                            <span className="font-medium">{user.email}</span>
                        </div>
                        <div>
                            <span className="block text-gray-500">Phone Number</span>
                            <span className="font-medium">+91 98765 43210</span>
                        </div>
                        <div>
                            <span className="block text-gray-500">Gender</span>
                            <span className="font-medium">Male</span>
                        </div>
                    </div>
                </div>

                <div>
                    <h2 className="text-lg font-semibold text-gray-700 mb-2">Account Settings</h2>
                    <div className="flex flex-col gap-2">
                        <button className="text-left text-primary hover:underline">Change Password</button>
                        <button className="text-left text-primary hover:underline">Manage Notifications</button>
                        <button className="text-left text-red-500 hover:underline">Delete Account</button>
                    </div>
                </div>
            </div>
        </div>
    );
}
