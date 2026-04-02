import React from 'react';
import { screen } from '@testing-library/react';
import Profile from './Profile';
import { renderWithProviders } from '../utils/test-utils';

describe('Profile Page', () => {
    test('renders user information when authenticated', () => {
        const preloadedState = {
            auth: {
                isAuthenticated: true,
                user: { name: 'Test User', email: 'test@example.com' }
            }
        };

        renderWithProviders(<Profile />, { preloadedState });

        expect(screen.getByText('Test User')).toBeInTheDocument();
        expect(screen.getByText('test@example.com')).toBeInTheDocument();
        expect(screen.getByText('Personal Information')).toBeInTheDocument();
    });

    test('redirects to login when not authenticated', () => {
        const preloadedState = {
            auth: {
                isAuthenticated: false,
                user: null
            }
        };

        renderWithProviders(<Profile />, { preloadedState });

        expect(screen.queryByText('Personal Information')).not.toBeInTheDocument();
    });
});
