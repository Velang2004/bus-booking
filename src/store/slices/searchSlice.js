import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    from: '',
    to: '',
    date: '',
    passengers: 1,
    results: [],
    loading: false,
    error: null,
};

const searchSlice = createSlice({
    name: 'search',
    initialState,
    reducers: {
        setSearchParams: (state, action) => {
            const { from, to, date, passengers } = action.payload;
            state.from = from;
            state.to = to;
            state.date = date;
            state.passengers = passengers;
        },
        setSearchResults: (state, action) => {
            state.results = action.payload;
            state.loading = false;
            state.error = null;
        },
        setLoading: (state, action) => {
            state.loading = action.payload;
        },
        setError: (state, action) => {
            state.error = action.payload;
            state.loading = false;
        },
    },
});

export const { setSearchParams, setSearchResults, setLoading, setError } = searchSlice.actions;
export default searchSlice.reducer;
