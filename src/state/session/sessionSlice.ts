import {createSlice, PayloadAction} from "@reduxjs/toolkit";
import {CarState} from "state/car/carSlice";

interface SessionsState {
    sessions: SessionState[];
}

export interface SessionState {
    name: string;
    cars: CarState[];
}

const initialState: SessionsState = {
    sessions: [],
};

const sessionSlice = createSlice({
    name: 'session',
    initialState,
    reducers: {
        sessionList(state, action: PayloadAction<SessionState[]>) {
            state.sessions = action.payload;
        },
        newSession(state, action: PayloadAction<SessionState>) {
            state.sessions.push(action.payload);
        },
    }
});


export default sessionSlice.reducer;
export const {sessionList, newSession,} = sessionSlice.actions;
