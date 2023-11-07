import {configureStore} from "@reduxjs/toolkit";
import carReducer from "state/car/carSlice";
import sessionReducer from "state/session/sessionSlice";

export const store = configureStore({
    reducer: {
        cars: carReducer,
        sessions: sessionReducer
    }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
