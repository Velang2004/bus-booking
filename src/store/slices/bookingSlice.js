import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    selectedBus: null,
    selectedSeats: [], // Array of seat objects
    passengerDetails: [], // Array of passenger info matching seats
    contactInfo: {
        email: '',
        phone: '',
    },
    bookingStatus: 'idle', // idle, holding, booked, failed
    currentBookingId: null,
};

const bookingSlice = createSlice({
    name: 'booking',
    initialState,
    reducers: {
        selectBus: (state, action) => {
            state.selectedBus = action.payload;
        },
        toggleSeat: (state, action) => {
            const seat = action.payload;
            const index = state.selectedSeats.findIndex(s => s.id === seat.id);
            if (index >= 0) {
                state.selectedSeats.splice(index, 1);
            } else {
                state.selectedSeats.push(seat);
            }
        },
        setPassengerDetails: (state, action) => {
            state.passengerDetails = action.payload;
        },
        setContactInfo: (state, action) => {
            state.contactInfo = action.payload;
        },
        setBookingStatus: (state, action) => {
            state.bookingStatus = action.payload;
        },
        setBookingSuccess: (state, action) => {
            state.currentBookingId = action.payload;
            state.bookingStatus = 'booked';
        },
        resetBooking: (state) => {
            return initialState;
        }
    },
});

export const { selectBus, toggleSeat, setPassengerDetails, setContactInfo, setBookingStatus, setBookingSuccess, resetBooking } = bookingSlice.actions;
export default bookingSlice.reducer;
