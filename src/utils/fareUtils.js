export const calculateTotalFare = (seats) => {
    return seats.reduce((total, seat) => total + seat.price, 0);
};

export const calculateTax = (amount) => {
    return Math.round(amount * 0.05);
};
