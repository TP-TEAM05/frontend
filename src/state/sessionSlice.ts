import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { CarState } from 'state/carSlice';
import { useCallback } from 'react';

export type SessionViewMode = 'map' | 'session-data' | 'all-cars';

interface SessionsState {
	sessions: SessionState[];
	openedView: SessionViewMode;
	historicalMeasurements: MeasurementData[];
	samplingInfo: string | null;
	totalMeasurementsCount: number;
}

// New interface for measurement data from completed sessions
export interface MeasurementData {
	car_session_id: number;
	sensor_type: string;
	sensor_id: number;
	car_id: number;
	vin: string;
	data1: number;
	data2: number;
	created_at: string;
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
	gps_horizontal_accuracy?: number;
	gps_available: boolean;
	gps_direction: number;
	gps_satellite_count?: number;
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
	voltage0: number;
	voltage1: number;
	voltage2: number;
	is_controlled_by_user?: boolean;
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
	| 'time_spent'
	| 'voltage0'
	| 'voltage1'
	| 'voltage2';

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
	'front_lidar',
	'voltage0',
	'voltage1',
	'voltage2'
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
	'Front Lidar',
	'Voltage 0',
	'Voltage 1',
	'Voltage 2'
];

const breakpoints = [30, 60, 300, 600];

export interface UpdateVehicleState {
	index: number;
	timestamp: string;
	type: string;
	vehicle: VehicleState;
}

const VEHICLE_MAP_UPDATE_TIME = 100;
const VEHICLE_HISTORY_UPDATE_TIME = 1000;
const HISTORY_MULTIPLIER = 2;

const initialState: SessionsState = {
	sessions: localStorage.getItem('sessions') ? JSON.parse(localStorage.getItem('sessions')!) : [],
	openedView: 'map',
	historicalMeasurements: [], // Add new field for historical measurements
	samplingInfo: null,
	totalMeasurementsCount: 0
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
		setViewMode(state, action: PayloadAction<SessionViewMode>) {
			state.openedView = action.payload;
		},
		saveMeasurement(
			state,
			action: PayloadAction<{ update: UpdateVehicleState; session_id: number }>
		) {
			const session_id = action.payload.session_id;
			const session = state.sessions.find((s) => s.id === session_id);
			if (session) {
				const vin = action.payload.update.vehicle.vin;
				const carIndex = session.cars.findIndex((c) => c.vin === vin);
				if (carIndex === -1) return;
				const cars = [...session.cars];
				const vehicleState = action.payload.update.vehicle;
				vehicleState.timestamp = new Date().getTime() / 1000;
				vehicleState.gps_available = !(
					48 - vehicleState.latitude > 5 || 17 - vehicleState.longitude > 5
				);
				vehicleState.gps_direction /= 100000.0;
				if (session.started_at && !session.ended_at) {
					debounce(
						(timeSpent) => {
							vehicleState.time_spent = timeSpent / 1000;
							cars[carIndex].vehicleStateHistory = filterSavedData([
								...(cars[carIndex].vehicleStateHistory ?? []),
								vehicleState
							]);
							cars[carIndex].lastVehicleStateHistoryUpdateTime = timeSpent;
							session.cars = [...cars];
						},
						VEHICLE_HISTORY_UPDATE_TIME / 2,
						session.started_at,
						cars[carIndex].lastVehicleStateHistoryUpdateTime!
					);
					if (state.openedView !== 'session-data') {
						debounce(
							(timeSpent) => {
								vehicleState.time_spent = timeSpent / 1000;
								cars[carIndex].vehicleState = vehicleState;
								cars[carIndex].lastVehicleStateUpdateTime = timeSpent;
								session.cars = [...cars];
							},
							VEHICLE_MAP_UPDATE_TIME / 2,
							session.started_at,
							cars[carIndex].lastVehicleStateUpdateTime!
						);
					}
				}
			}
		},
		// Update the reducer to store sampling information
		setHistoricalMeasurements(
			state,
			action: PayloadAction<{
				measurements: MeasurementData[];
				sampling?: string;
				total_count?: number;
			}>
		) {
			state.historicalMeasurements = action.payload.measurements;
			state.samplingInfo = action.payload.sampling || null;
			state.totalMeasurementsCount = action.payload.total_count || 0;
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

function filterSavedData(oldHistory: VehicleState[]) {
	const history: VehicleState[] = [];
	let last_timestamp = 0;
	const now = new Date().getTime() / 1000;
	for (let i = 0; i < oldHistory.length; i++) {
		const item = oldHistory[i];
		const gap = now - item.timestamp!;
		let min_gap = VEHICLE_HISTORY_UPDATE_TIME / 1000;
		breakpoints.forEach((g) => {
			if (gap >= g) {
				min_gap *= HISTORY_MULTIPLIER;
			}
		});
		if (item.timestamp! - last_timestamp >= min_gap) {
			history.push(item);
			last_timestamp = item.timestamp!;
		}
	}
	return history;
}

export default sessionSlice.reducer;
export const {
	sessionList,
	removeSession,
	addSession,
	setViewMode,
	saveMeasurement,
	setHistoricalMeasurements
} = sessionSlice.actions;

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
