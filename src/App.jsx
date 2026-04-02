import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import SearchResults from './pages/SearchResults';
import BusDetails from './pages/BusDetails';
import Checkout from './pages/Checkout';
import BookingSuccess from './pages/BookingSuccess';
import Bookings from './pages/Bookings';
import Login from './pages/Login';
import Profile from './pages/Profile';
import NotFound from './pages/NotFound';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <Header />
        <main className="flex-grow container mx-auto px-4 py-6">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/search" element={<SearchResults />} />
            <Route path="/bus/:id" element={<BusDetails />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/booking/success/:bookingId" element={<BookingSuccess />} />
            <Route path="/bookings" element={<Bookings />} />
            <Route path="/login" element={<Login />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <footer className="bg-secondary text-white py-6 text-center mt-auto">
          <p>&copy; 2024 BusBooking. All rights reserved.</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
