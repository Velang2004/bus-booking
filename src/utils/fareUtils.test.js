import { calculateTotalFare, calculateTax } from './fareUtils';

describe('Fare Utils', () => {
    test('calculateTotalFare sums up seat prices', () => {
        const seats = [{ price: 500 }, { price: 300 }];
        expect(calculateTotalFare(seats)).toBe(800);
    });

    test('calculateTotalFare returns 0 for empty seats', () => {
        expect(calculateTotalFare([])).toBe(0);
    });

    test('calculateTax returns 5% of amount', () => {
        expect(calculateTax(100)).toBe(5);
        expect(calculateTax(200)).toBe(10);
    });
});
