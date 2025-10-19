import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface SocketOpenState {
	open: boolean;
}

const initialState: SocketOpenState = {
	open: false
};

const socketOpenSlice = createSlice({
	name: 'socketOpen',
	initialState,
	reducers: {
		setOpen(state, action: PayloadAction<boolean>) {
			state.open = action.payload;
		}
	}
});

export default socketOpenSlice.reducer;
export const { setOpen } = socketOpenSlice.actions;
