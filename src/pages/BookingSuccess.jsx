import { useParams, Link } from 'react-router-dom';
import { CheckCircleIcon, ArrowDownTrayIcon, ShareIcon } from '@heroicons/react/24/outline';
import { jsPDF } from 'jspdf';

export default function BookingSuccess() {
    const { bookingId } = useParams();

    const downloadTicket = () => {
        const doc = new jsPDF();
        doc.setFontSize(20);
        doc.text("RedBus Clone Ticket", 105, 20, null, null, "center");

        doc.setFontSize(12);
        doc.text(`Booking ID: ${bookingId}`, 20, 40);
        doc.text(`Status: Confirmed`, 20, 50);
        doc.text(`Date: ${new Date().toLocaleDateString()}`, 20, 60);

        doc.text("Thank you for booking with us!", 105, 80, null, null, "center");

        doc.save(`ticket_${bookingId}.pdf`);
    };

    const shareBooking = () => {
        if (navigator.share) {
            navigator.share({
                title: 'My Bus Booking',
                text: `I booked a bus ticket! Booking ID: ${bookingId}`,
                url: window.location.href,
            }).catch(console.error);
        } else {
            navigator.clipboard.writeText(window.location.href);
            alert('Link copied to clipboard!');
        }
    };

    return (
        <div className="flex flex-col items-center justify-center py-12">
            <CheckCircleIcon className="h-24 w-24 text-green-500 mb-4" />
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Booking Confirmed!</h1>
            <p className="text-gray-600 mb-8">Your booking ID is <span className="font-bold text-gray-800">{bookingId}</span></p>

            <div className="flex gap-4">
                <button
                    onClick={downloadTicket}
                    className="flex items-center gap-2 bg-white border border-gray-300 px-6 py-2 rounded-md font-medium hover:bg-gray-50 transition shadow-sm"
                >
                    <ArrowDownTrayIcon className="h-5 w-5" /> Download Ticket
                </button>

                <button
                    onClick={shareBooking}
                    className="flex items-center gap-2 bg-white border border-gray-300 px-6 py-2 rounded-md font-medium hover:bg-gray-50 transition shadow-sm"
                >
                    <ShareIcon className="h-5 w-5" /> Share
                </button>

                <Link
                    to="/"
                    className="bg-primary text-white px-6 py-2 rounded-md font-medium hover:bg-red-700 transition shadow-md"
                >
                    Book Another Bus
                </Link>
            </div>
        </div>
    );
}
