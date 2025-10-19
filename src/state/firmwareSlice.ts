import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface FirmwaresState {
	firmwares: FirmwareState[];
}

export interface FirmwareState {
	id: number;
	version: string;
	description: string;
}

const initialState: FirmwaresState = {
	firmwares: localStorage.getItem('firmwares') ? JSON.parse(localStorage.getItem('firmwares')!) : []
};

const firmwareSlice = createSlice({
	name: 'firmware',
	initialState,
	reducers: {
		addFirmware(state, action: PayloadAction<FirmwareState>) {
			state.firmwares.push(action.payload);
			localStorage.setItem('firmwares', JSON.stringify(state.firmwares));
		},
		removeFirmware(state, action: PayloadAction<number>) {
			state.firmwares = state.firmwares.filter((f) => f.id !== action.payload);
			localStorage.setItem('firmwares', JSON.stringify(state.firmwares));
		},
		firmwareList(state, action: PayloadAction<FirmwareState[]>) {
			state.firmwares = action.payload;
			localStorage.setItem('firmwares', JSON.stringify(action.payload));
		}
	}
});

export default firmwareSlice.reducer;
export const { addFirmware, removeFirmware, firmwareList } = firmwareSlice.actions;
