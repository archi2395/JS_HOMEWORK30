import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  data: null,
  loading: false,
  error: null,
};

const swapiSlice = createSlice({
  name: 'swapi',
  initialState,
  reducers: {
    fetchStart: (state) => {
      state.loading = true;
      state.error = null;
    },

    fetchSuccess: (state, action) => {
      state.loading = false;
      state.data = action.payload;
    },

    fetchError: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    clearData: (state) => {
      state.data = null;
      state.error = null;
    },
  },
});

export const { fetchStart, fetchSuccess, fetchError, clearData } =
  swapiSlice.actions;

export default swapiSlice.reducer;