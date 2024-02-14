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
		}
	}
});

export default sessionSlice.reducer;
export const { sessionList, removeSession, addSession } = sessionSlice.actions;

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
