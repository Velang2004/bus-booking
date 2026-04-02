describe('Bus Booking Flow', () => {
    it('should complete a booking successfully', () => {
        cy.visit('/');

        // Search
        cy.get('input[placeholder="From"]').type('Mumbai');
        cy.get('input[placeholder="To"]').type('Pune');
        // Set date to tomorrow
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        const dateStr = tomorrow.toISOString().split('T')[0];
        cy.get('input[type="date"]').type(dateStr);

        cy.contains('SEARCH').click();

        // Results
        cy.url().should('include', '/search');
        cy.contains('VIEW SEATS').first().click();

        // Seat Selection
        cy.url().should('include', '/bus/');
        cy.contains('Select Seats');
        // Wait for seats to load
        cy.get('button').contains('1A').should('be.visible').click();
        cy.contains('PROCEED TO BOOK').click();

        // Checkout
        cy.url().should('include', '/checkout');
        cy.get('input[name="passengers.0.name"]').type('John Doe');
        cy.get('input[name="passengers.0.age"]').type('30');
        cy.get('select[name="passengers.0.gender"]').select('Male');
        cy.get('input[name="email"]').type('john@example.com');
        cy.get('input[name="phone"]').type('9876543210');
        cy.contains('PAY & BOOK').click();

        // Success
        cy.url().should('include', '/booking/success');
        cy.contains('Booking Confirmed!');

        // My Bookings
        cy.contains('My Bookings').click();
        cy.url().should('include', '/bookings');
        // Check if booking is listed (check for operator name or status)
        cy.contains('Confirmed');
    });
});
