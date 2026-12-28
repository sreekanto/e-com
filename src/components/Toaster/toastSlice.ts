import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface ToastState {
  /** Changes with every toast, so the same message twice restarts the timer. */
  id: number;
  message: string | null;
}

const initialState: ToastState = { id: 0, message: null };

const toastSlice = createSlice({
  name: "toast",
  initialState,
  reducers: {
    showToast: (state, action: PayloadAction<string>) => {
      state.id++;
      state.message = action.payload;
    },
    hideToast: (state) => {
      state.message = null;
    },
  },
});

export const { showToast, hideToast } = toastSlice.actions;
export default toastSlice.reducer;
