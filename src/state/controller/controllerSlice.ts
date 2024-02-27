import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface ControllersState {
	controllers: ControllerState[];
}

export interface ControllerState {
	id: number;
	name: string;
	type: string;
	description: string;
	vin?: string;
	firmwareId?: number | null;
	firmware_version?: string;
	firmware_description?: string;
}

const initialState: ControllersState = {
	controllers: []
};

const controllerSlice = createSlice({
	name: 'controller',
	initialState,
	reducers: {
		addController(state, action: PayloadAction<ControllerState>) {
			state.controllers.push(action.payload);
		},
		removeController(state, action: PayloadAction<number>) {
			state.controllers = state.controllers.filter((c) => c.id !== action.payload);
		},
		controllerList(state, action: PayloadAction<ControllerState[]>) {
			state.controllers = action.payload;
		}
	}
});

export default controllerSlice.reducer;
export const { addController, removeController, controllerList } = controllerSlice.actions;
