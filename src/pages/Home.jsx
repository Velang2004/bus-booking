import SearchForm from '../components/SearchForm';

export default function Home() {
    return (
        <div className="space-y-8">
            <div className="bg-gradient-to-r from-primary to-red-600 rounded-xl p-8 text-white shadow-xl relative overflow-hidden">
                <div className="relative z-10 max-w-3xl mx-auto text-center space-y-6">
                    <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
                        Book Bus Tickets Online
                    </h1>
                    <p className="text-lg opacity-90 mb-8">
                        India's No. 1 Online Bus Ticket Booking Site
                    </p>

                    <div className="bg-white rounded-lg p-2 shadow-lg text-gray-800">
                        <SearchForm />
                    </div>
                </div>

                {/* Decorative circles */}
                <div className="absolute top-0 left-0 w-64 h-64 bg-white opacity-10 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-white opacity-10 rounded-full translate-x-1/3 translate-y-1/3"></div>
            </div>

            <div className="max-w-6xl mx-auto">
                <h2 className="text-2xl font-bold mb-4 text-gray-800">Offers & Deals</h2>
                <div className="grid md:grid-cols-3 gap-4">
                    {[1, 2, 3].map(i => (
                        <div key={i} className="bg-white p-4 rounded-lg shadow border border-gray-100 flex gap-4 items-center">
                            <div className="h-12 w-12 bg-red-100 rounded-full flex items-center justify-center text-red-600 font-bold">
                                %{i}0
                            </div>
                            <div>
                                <div className="font-bold text-gray-800">Save up to {i}0%</div>
                                <div className="text-sm text-gray-500">Use code BUS{i}0</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
