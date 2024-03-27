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
	timestamp?: string;
}

export interface UpdateVehicleState {
	index: number;
	timestamp: string;
	type: string;
	vehicle: VehicleState;
}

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
			const session_id = action.payload.session_id == 0 ? 1 : action.payload.session_id;
			const session = state.sessions.find((s) => s.id === session_id);
			if (session) {
				let vin = action.payload.update.vehicle.vin;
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
				vehicle.timestamp = action.payload.update.timestamp;
				cars[carIndex].vehicleState = action.payload.update.vehicle;
				session.cars = [...cars];
			}
		}
	}
});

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
