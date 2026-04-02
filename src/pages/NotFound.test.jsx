import React from 'react';
import { screen } from '@testing-library/react';
import NotFound from './NotFound';
import { renderWithProviders } from '../utils/test-utils';

describe('NotFound Page', () => {
    test('renders 404 message', () => {
        renderWithProviders(<NotFound />);
        expect(screen.getByText('404')).toBeInTheDocument();
        expect(screen.getByText('Page Not Found')).toBeInTheDocument();
        expect(screen.getByRole('link', { name: /go to homepage/i })).toBeInTheDocument();
    });
});
