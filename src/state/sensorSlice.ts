import { createSlice, PayloadAction } from '@reduxjs/toolkit';
// import { useListFirmware } from 'sockets/firmwares';

interface SensorsState {
	sensors: SensorState[];
}

export interface SensorState {
	id: number;
	name: string;
	sensor_type: string;
	controller_id: number;
}

const initialState: SensorsState = {
	sensors: []
};

const sensorSlice = createSlice({
	name: 'sensors',
	initialState,
	reducers: {
		addSensor(state, action: PayloadAction<SensorState>) {
			state.sensors.push(action.payload);
		},
		removeSensor(state, action: PayloadAction<number>) {
			state.sensors = state.sensors.filter((s) => s.id !== action.payload);
		},
		sensorList(state, action: PayloadAction<SensorState[]>) {
			state.sensors = action.payload;
		}
	}
});

export default sensorSlice.reducer;
export const { addSensor, removeSensor, sensorList } = sensorSlice.actions;
