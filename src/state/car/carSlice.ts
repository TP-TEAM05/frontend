import {createSlice} from "@reduxjs/toolkit";

interface CarState {
    vin: string;
}

const initialState: CarState = {
    vin: 'testvin',
};

const carSlice = createSlice({
    name: 'car',
    initialState,
    reducers: {
        setVin(state, action) {
            state.vin = action.payload;
        },
    },
});

export default carSlice.reducer;
export const {setVin} = carSlice.actions;
