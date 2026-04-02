import bookingReducer from './store/slices/bookingSlice';
import searchReducer from './store/slices/searchSlice';

test('slices import', () => {
    expect(bookingReducer).toBeDefined();
    expect(searchReducer).toBeDefined();
});
