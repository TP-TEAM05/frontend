import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { VehicleState } from '../session/sessionSlice';

interface CarsState {
	cars: CarState[];
}

export interface CarState {
	vin: string;
	name: string;
	color: string;
	connected: boolean;
	vehicleState?: VehicleState;
}

const initialState: CarsState = {
	cars: []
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
			}
		},
		removeCar(state, action: PayloadAction<string>) {
			state.cars = state.cars.filter((car) => car.vin !== action.payload);
		},
		carList(state, action: PayloadAction<CarState[]>) {
			state.cars = action.payload;
		}
	}
});

export default carSlice.reducer;
export const { addCar, removeCar, carList } = carSlice.actions;
