import { configureStore, createSlice } from '@reduxjs/toolkit';

// External file in a larger architecture
const flagsSlice = createSlice({
  name: `flags`,
  initialState: [],
  reducers: {
    setFlags: (state, action) => {
      return action.payload;
    }
  }
});

// Store configuration
export const store = configureStore({
  reducer: {
    flags: flagsSlice.reducer
  },
});

// Actions/Setters
export const { setFlags } = flagsSlice.actions;