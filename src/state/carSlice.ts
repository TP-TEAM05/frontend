import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { VehicleState } from 'state/sessionSlice';

interface CarsState {
	cars: CarState[];
	loading: boolean;
}

export interface CarState {
	vin: string;
	name: string;
	color: string;
	connected: boolean;
	vehicleState?: VehicleState;
	lastVehicleStateUpdateTime?: number;
	lastVehicleStateHistoryUpdateTime?: number;
	vehicleStateHistory?: VehicleState[];
	is_controlled_by_user?: boolean;
	session_id?: number;
}

const initialState: CarsState = {
	cars: [],
	loading: true
};

const carSlice = createSlice({
	name: 'car',
	initialState,
	reducers: {
		addCar(state, action: PayloadAction<CarState>) {
			const car = state.cars.find((car) => car.vin === action.payload.vin);
			if (car !== undefined) {
				car.connected = true;
			} else {
				state.cars.push(action.payload);
				state.loading = false;
			}
		},
		removeCar(state, action: PayloadAction<string>) {
			state.cars = state.cars.filter((car) => car.vin !== action.payload);
		},
		carList(state, action: PayloadAction<CarState[]>) {
			state.cars = action.payload;
			state.loading = false;
		}
	}
});

export default carSlice.reducer;
export const { addCar, removeCar, carList } = carSlice.actions;
