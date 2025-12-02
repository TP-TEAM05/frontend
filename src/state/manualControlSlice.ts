import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface ManualControlState {
	isActive: boolean;
	controlledVin: string | null;
	gamepadConnected: boolean;
}

const initialState: ManualControlState = {
	isActive: false,
	controlledVin: null,
	gamepadConnected: false
};

const manualControlSlice = createSlice({
	name: 'manualControl',
	initialState,
	reducers: {
		startManualControl(state, action: PayloadAction<string>) {
			state.isActive = true;
			state.controlledVin = action.payload;
		},
		stopManualControl(state) {
			state.isActive = false;
			state.controlledVin = null;
		},
		setGamepadConnected(state, action: PayloadAction<boolean>) {
			state.gamepadConnected = action.payload;
		}
	}
});

export default manualControlSlice.reducer;
export const { startManualControl, stopManualControl, setGamepadConnected } =
	manualControlSlice.actions;
