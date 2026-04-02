import { useDispatch, useSelector } from 'react-redux';
import { toggleSeat } from '../store/slices/bookingSlice';
import clsx from 'clsx';

export default function SeatMap({ seats }) {
    const dispatch = useDispatch();
    const { selectedSeats } = useSelector(state => state.booking);

    const isSelected = (seat) => selectedSeats.some(s => s.id === seat.id);

    // Group seats by row for rendering
    // We assume seats have 'row' property. If not, we might need to infer or just grid them.
    // The mock data has 'row' and 'col'.
    const rows = [...new Set(seats.map(s => s.row))].sort((a, b) => a - b);

    return (
        <div className="flex flex-col items-center gap-3 overflow-x-auto p-4 border rounded-lg bg-gray-50">
            <div className="w-full flex justify-center mb-4 gap-6 text-sm">
                <div className="flex items-center gap-2"><div className="w-5 h-5 bg-white border border-gray-400 rounded-sm"></div> Available</div>
                <div className="flex items-center gap-2"><div className="w-5 h-5 bg-gray-300 rounded-sm"></div> Booked</div>
                <div className="flex items-center gap-2"><div className="w-5 h-5 bg-green-500 rounded-sm"></div> Selected</div>
            </div>

            <div className="border-2 border-gray-200 p-4 rounded-lg bg-white inline-block">
                <div className="text-center text-gray-400 text-xs mb-2">FRONT</div>
                {rows.map(rowNum => (
                    <div key={rowNum} className="flex gap-3 justify-center mb-2">
                        {seats.filter(s => s.row === rowNum).sort((a, b) => a.col - b.col).map(seat => {
                            const selected = isSelected(seat);
                            const booked = seat.status === 'booked';

                            // Add gap for aisle if needed (simple logic: if col gap > 1)
                            // For now relying on flex gap, but if we want specific aisle we can check col diff.

                            return (
                                <button
                                    key={seat.id}
                                    disabled={booked}
                                    onClick={() => dispatch(toggleSeat(seat))}
                                    className={clsx(
                                        "w-10 h-10 md:w-12 md:h-12 border rounded-md flex items-center justify-center text-xs font-medium transition relative shadow-sm",
                                        booked ? "bg-gray-300 text-gray-500 cursor-not-allowed border-transparent" :
                                            selected ? "bg-green-500 text-white border-green-600 transform scale-105" :
                                                "bg-white border-gray-300 hover:border-primary hover:text-primary hover:shadow-md"
                                    )}
                                    title={`Seat ${seat.label} - ₹${seat.price}`}
                                >
                                    {seat.label}
                                    {/* Sleeper indicator */}
                                    {seat.type === 'sleeper' && <div className="absolute bottom-1 w-8 h-0.5 bg-current opacity-30"></div>}
                                </button>
                            );
                        })}
                    </div>
                ))}
                <div className="text-center text-gray-400 text-xs mt-2">REAR</div>
            </div>
        </div>
    );
}
