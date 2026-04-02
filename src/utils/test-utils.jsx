import React from 'react';
import { render } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { BrowserRouter } from 'react-router-dom';
import authReducer from '../store/slices/authSlice';
import bookingReducer from '../store/slices/bookingSlice';
import searchReducer from '../store/slices/searchSlice';

export function renderWithProviders(
    ui,
    {
        preloadedState = {},
        store = configureStore({
            reducer: { auth: authReducer, booking: bookingReducer, search: searchReducer },
            preloadedState,
        }),
        ...renderOptions
    } = {}
) {
    function Wrapper({ children }) {
        return (
            <Provider store={store}>
                <BrowserRouter>{children}</BrowserRouter>
            </Provider>
        );
    }
    return { store, ...render(ui, { wrapper: Wrapper, ...renderOptions }) };
}
