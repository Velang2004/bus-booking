# Bus Booking App (RedBus Clone)

A frontend-only bus reservation application built with React, Redux Toolkit, and Tailwind CSS.
This app uses Mock Service Worker (MSW) to simulate backend APIs.

## Features

- **Search**: Search buses by source, destination, and date.
- **Filters**: Filter by bus type, amenities, etc.
- **Seat Selection**: Interactive seat map with varying prices.
- **Checkout**: Passenger details form with validation.
- **Booking Management**: View upcoming and past bookings, cancel bookings.
- **Mock Auth**: Login/Signup simulation.
- **PDF Ticket**: Download ticket as PDF.
- **Responsive**: Mobile-first design.

## Tech Stack

- **React** (Vite)
- **Redux Toolkit** (State Management)
- **Tailwind CSS** (Styling)
- **React Router v6** (Routing)
- **React Hook Form + Yup** (Form Validation)
- **MSW** (API Mocking)
- **Jest + React Testing Library** (Unit Testing)
- **Cypress** (E2E Testing)

## Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:5173`.
   MSW will intercept requests in the browser.

3. **Run Unit Tests**
   ```bash
   npm test
   ```

4. **Run E2E Tests**
   ```bash
   npx cypress run
   ```
   (Ensure the dev server is running in another terminal)

## Accessibility Checklist

- [x] Semantic HTML elements (header, main, footer, nav, button, etc.)
- [x] Keyboard navigation support for interactive elements.
- [x] ARIA labels for icons and non-text buttons.
- [x] Form labels and validation messages.
- [x] Sufficient color contrast (Tailwind gray-500+ and primary red).
- [x] Focus management (default browser focus rings).

## Project Structure

- `src/components`: Reusable UI components (Header, SeatMap, etc.)
- `src/pages`: Route components (Home, SearchResults, etc.)
- `src/store`: Redux store and slices.
- `src/mocks`: MSW handlers and browser setup.
- `src/utils`: Helper functions.

## Notes

- Data is persisted in `localStorage` (bookings, user session).
- API calls are simulated with random delays and occasional failures (configurable in handlers).
