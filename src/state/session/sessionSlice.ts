import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { CarState } from 'state/car/carSlice';
import { useCallback } from 'react';

interface SessionsState {
	sessions: SessionState[];
}

export interface SessionState {
	id: number;
	name: string;
	cars: CarState[];
	created_at: string;
	started_at?: string | null;
	ended_at?: string | null;
}

export interface VehicleState {
	vin: string;
	latitude: number;
	longitude: number;
	gps_direction: number;
	front_ultrasonic: number;
	rear_ultrasonic: number;
	front_lidar: number;
	speed_front_left: number;
	speed_front_right: number;
	speed_rear_left: number;
	speed_rear_right: number;
	speed?: number;
	timestamp?: number;
	time_spent?: number;
}

export type VehicleStateTypes =
	| 'latitude'
	| 'longitude'
	| 'gps_direction'
	| 'front_ultrasonic'
	| 'rear_ultrasonic'
	| 'front_lidar'
	| 'speed_front_left'
	| 'speed_front_right'
	| 'speed_rear_left'
	| 'speed_rear_right'
	| 'speed'
	| 'time_spent';

export const VEHICLE_STATE_TYPES = [
	'time_spent',
	'speed',
	'speed_front_left',
	'speed_front_right',
	'speed_rear_left',
	'speed_rear_right',
	'latitude',
	'longitude',
	'gps_direction',
	'front_ultrasonic',
	'rear_ultrasonic',
	'front_lidar'
];
export const VEHICLE_STATE_TYPE_NAMES = [
	'Time',
	'Speed',
	'Speed Front Left',
	'Speed Rear Left',
	'Speed Front Right',
	'Speed Rear Right',
	'Latitude',
	'Longitude',
	'GPS Direction',
	'Front Ultrasonic',
	'Rear Ultrasonic',
	'Front Lidar'
];

export interface UpdateVehicleState {
	index: number;
	timestamp: string;
	type: string;
	vehicle: VehicleState;
}

const VEHICLE_MAP_UPDATE_TIME = 100;
const VEHICLE_HISTORY_UPDATE_TIME = 1000;

const initialState: SessionsState = {
	sessions: localStorage.getItem('sessions') ? JSON.parse(localStorage.getItem('sessions')!) : []
};

const sessionSlice = createSlice({
	name: 'session',
	initialState,
	reducers: {
		addSession(state, action: PayloadAction<SessionState>) {
			state.sessions.push(action.payload);
			localStorage.setItem('sessions', JSON.stringify(state.sessions));
		},
		removeSession(state, action: PayloadAction<number>) {
			state.sessions = state.sessions.filter((session) => session.id !== action.payload);
			localStorage.setItem('sessions', JSON.stringify(state.sessions));
		},
		sessionList(state, action: PayloadAction<SessionState[]>) {
			state.sessions = action.payload;
			localStorage.setItem('sessions', JSON.stringify(action.payload));
		},
		saveMeasurement(
			state,
			action: PayloadAction<{ update: UpdateVehicleState; session_id: number }>
		) {
			const session_id = action.payload.session_id;
			const session = state.sessions.find((s) => s.id === session_id);
			if (session) {
				let vin = action.payload.update.vehicle.vin;
				// This fix is for the car-simulator demo
				if (vin === 'car1') vin = 'C4RF117S7U0000001';
				if (vin === 'car2') vin = 'C4RF117S7U0000002';
				const carIndex = session.cars.findIndex((c) => c.vin === vin);
				if (carIndex === -1) return;
				const cars = [...session.cars];
				const vehicle = action.payload.update.vehicle;
				vehicle.speed =
					(vehicle.speed_front_left +
						vehicle.speed_front_right +
						vehicle.speed_rear_left +
						vehicle.speed_rear_right) /
					4;

				if (session.started_at && !session.ended_at) {
					let carsUpdated = false;
					debounce(
						(timeSpent) => {
							if (cars[carIndex].vehicleStateHistory === undefined) {
								cars[carIndex].vehicleStateHistory = [];
							}
							vehicle.timestamp = new Date().getTime() / 1000;
							vehicle.time_spent = timeSpent / 1000;
							cars[carIndex].vehicleStateHistory!.push(vehicle);
							cars[carIndex].lastVehicleStateHistoryUpdateTime = timeSpent;
							carsUpdated = true;
						},
						VEHICLE_HISTORY_UPDATE_TIME,
						session.started_at,
						cars[carIndex].lastVehicleStateHistoryUpdateTime!
					);
					debounce(
						(timeSpent) => {
							vehicle.timestamp = new Date().getTime() / 1000;
							vehicle.time_spent = timeSpent / 1000;
							cars[carIndex].vehicleState = vehicle;
							cars[carIndex].lastVehicleStateUpdateTime = timeSpent;
							carsUpdated = true;
						},
						VEHICLE_MAP_UPDATE_TIME,
						session.started_at,
						cars[carIndex].lastVehicleStateUpdateTime!
					);
					if (carsUpdated) {
						session.cars = [...cars];
					}
				}
			}
		}
	}
});

function debounce(
	callback: (timeSpent: number) => void,
	waitTime: number,
	start_time: string,
	last_update_time: number
) {
	let timeSpent = new Date().getTime() - new Date(start_time).getTime();
	timeSpent = Math.floor(timeSpent / waitTime) * waitTime;
	if (last_update_time === undefined || last_update_time + waitTime < timeSpent) {
		callback(timeSpent);
	}
}

export default sessionSlice.reducer;
export const { sessionList, removeSession, addSession, saveMeasurement } = sessionSlice.actions;

export const useSessionOutputMapping = () => {
	return useCallback((session: Partial<SessionState>) => {
		return {
			id: session.id,
			name: session.name,
			cars: (session.cars || []).map((c) => c.vin),
			created_at: session.created_at
		};
	}, []);
};
