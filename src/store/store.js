import { configureStore } from '@reduxjs/toolkit';
import searchReducer from './slices/searchSlice';
import bookingReducer from './slices/bookingSlice';
import authReducer from './slices/authSlice';

export const store = configureStore({
    reducer: {
        search: searchReducer,
        booking: bookingReducer,
        auth: authReducer,
    },
});
