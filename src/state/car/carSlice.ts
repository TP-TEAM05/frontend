import {createSlice, PayloadAction} from "@reduxjs/toolkit";

interface CarsState {
    cars: CarState[];
}

export interface CarState {
    vin: string;
    name: string;
    color: string;
    firmware_version: string;
    connected: boolean;
}

const initialState: CarsState = {
    cars: [],
};

const carSlice = createSlice({
    name: 'car',
    initialState,
    reducers: {
        carConnected(state, action: PayloadAction<CarState>) {
            let car = state.cars.find((car) => car.vin === action.payload.vin)
            if (car !== undefined) {
                car.connected = true;
            } else {
                state.cars.push(action.payload);
            }
        },
        carDisconnected(state, action: PayloadAction<string>) {
            state.cars = state.cars.map((car) => {
                if (car.vin === action.payload) {
                    car.connected = false;
                }
                return car;
            });
        },
        carList(state, action: PayloadAction<CarState[]>) {
            state.cars = action.payload;
        },
    }
});


export default carSlice.reducer;
export const {carConnected, carDisconnected, carList,} = carSlice.actions;
