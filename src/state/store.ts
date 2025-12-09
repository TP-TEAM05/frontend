import { configureStore } from '@reduxjs/toolkit';
import carReducer from 'state/carSlice';
import sessionReducer from 'state/sessionSlice';
import firmwareReducer from 'state/firmwareSlice';
import controllerReducer from 'state/controllerSlice';
import sensorReducer from 'state/sensorSlice';
import socketOpenReducer from 'state/socketOpenSlice';
import manualControlReducer from 'state/manualControlSlice';
import reducer from 'state/sessionSlice';

export const store = configureStore({
	reducer: {
		cars: carReducer,
		sessions: sessionReducer,
		firmwares: firmwareReducer,
		controllers: controllerReducer,
		sensors: sensorReducer,
		socketOpen: socketOpenReducer,
		manualControl: manualControlReducer
	},
	devTools: true
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
;(window as any).store = store;
