import { http, HttpResponse, delay } from 'msw';

const cities = [
    { id: '1', name: 'Mumbai', code: 'BOM' },
    { id: '2', name: 'Pune', code: 'PNQ' },
    { id: '3', name: 'Bangalore', code: 'BLR' },
    { id: '4', name: 'Chennai', code: 'MAA' },
    { id: '5', name: 'Delhi', code: 'DEL' },
    { id: '6', name: 'Hyderabad', code: 'HYD' },
];

const buses = [
    {
        busId: '101',
        operator: 'Zingbus',
        type: 'Volvo Multi-Axle A/C Sleeper (2+1)',
        depart: '22:00',
        arrive: '06:00',
        duration: '8h 00m',
        price: 850,
        rating: 4.5,
        amenities: ['wifi', 'water', 'charging'],
        availableSeatsCount: 15,
    },
    {
        busId: '102',
        operator: 'VRL Travels',
        type: 'Scania AC Multi Axle Sleeper (2+1)',
        depart: '21:30',
        arrive: '05:30',
        duration: '8h 00m',
        price: 950,
        rating: 4.7,
        amenities: ['wifi', 'blanket', 'charging', 'movie'],
        availableSeatsCount: 8,
    },
    {
        busId: '103',
        operator: 'Orange Tours',
        type: 'A/C Sleeper (2+1)',
        depart: '23:00',
        arrive: '07:30',
        duration: '8h 30m',
        price: 750,
        rating: 4.2,
        amenities: ['water', 'charging'],
        availableSeatsCount: 20,
    }
];

export const handlers = [
    http.get('/api/cities', async () => {
        await delay(500);
        return HttpResponse.json(cities);
    }),

    http.get('/api/search', async () => {
        await delay(800);
        // In a real app, filter by query params
        return HttpResponse.json(buses);
    }),

    http.get('/api/bus/:id', async ({ params }) => {
        await delay(600);
        const bus = buses.find(b => b.busId === params.id);
        if (!bus) return new HttpResponse(null, { status: 404 });

        // Mock seats
        const seats = [];
        const rows = 10;
        const cols = 3; // 2+1 layout
        for (let i = 1; i <= rows; i++) {
            seats.push({ id: `${i}A`, label: `${i}A`, type: 'sleeper', price: bus.price, status: Math.random() > 0.8 ? 'booked' : 'available', row: i, col: 1 });
            seats.push({ id: `${i}B`, label: `${i}B`, type: 'sleeper', price: bus.price, status: Math.random() > 0.8 ? 'booked' : 'available', row: i, col: 2 });
            // Gap
            seats.push({ id: `${i}C`, label: `${i}C`, type: 'sleeper', price: bus.price + 100, status: Math.random() > 0.8 ? 'booked' : 'available', row: i, col: 4 });
        }

        return HttpResponse.json({
            ...bus,
            route: [
                { stop: 'Start Point', time: bus.depart },
                { stop: 'Mid Point', time: '02:00' },
                { stop: 'End Point', time: bus.arrive }
            ],
            seats,
            fareRules: 'Non-refundable within 4 hours.',
            cancellationPolicy: '50% refund before 24h.'
        });
    }),

    http.post('/api/hold', async () => {
        await delay(500);
        return HttpResponse.json({
            holdId: 'hold_' + Date.now(),
            expiresAt: Date.now() + 10 * 60 * 1000 // 10 mins
        });
    }),

    http.post('/api/book', async () => {
        await delay(1500);
        return HttpResponse.json({
            bookingId: 'BK' + Math.floor(Math.random() * 10000),
            status: 'confirmed',
            ticket: {
                pnr: 'PNR' + Math.floor(Math.random() * 100000),
            }
        });
    }),

    http.post('/api/auth/login', async () => {
        await delay(500);
        return HttpResponse.json({
            token: 'mock-jwt-token',
            user: {
                id: 'u1',
                name: 'John Doe',
                email: 'john@example.com'
            }
        })
    })
];
