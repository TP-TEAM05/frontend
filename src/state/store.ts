import { configureStore } from '@reduxjs/toolkit';
import carReducer from 'state/car/carSlice';
import sessionReducer from 'state/session/sessionSlice';
import firmwareReducer from 'state/firmware/firmwareSlice';
import controllerReducer from 'state/controller/controllerSlice';
import sensorReducer from 'state/sensor/sensorSlice';
import socketOpenReducer from 'state/socketOpen/socketOpenSlice';

export const store = configureStore({
	reducer: {
		cars: carReducer,
		sessions: sessionReducer,
		firmwares: firmwareReducer,
		controllers: controllerReducer,
		sensors: sensorReducer,
		socketOpen: socketOpenReducer
	}
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
