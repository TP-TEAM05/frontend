import {createSlice, PayloadAction} from "@reduxjs/toolkit";
import {CarState} from "state/car/carSlice";

interface SessionsState {
    sessions: SessionState[];
}

export interface SessionState {
    id: number;
    name: string;
    cars: CarState[];
    created_at: Date;
}

const initialState: SessionsState = {
    sessions: localStorage.getItem("sessions") ? JSON.parse(localStorage.getItem("sessions")!) : [],
};

const sessionSlice = createSlice({
    name: 'session',
    initialState,
    reducers: {
        sessionList(state, action: PayloadAction<SessionState[]>) {
            state.sessions = action.payload;
            localStorage.setItem("sessions", JSON.stringify(action.payload));
        },
        newSession(state, action: PayloadAction<SessionState>) {
            state.sessions.push(action.payload);
            localStorage.setItem("sessions", JSON.stringify(state.sessions));
        },
    }
});


export default sessionSlice.reducer;
export const {sessionList, newSession,} = sessionSlice.actions;
