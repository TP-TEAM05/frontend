import {store} from "state/store";
import {sessionList, SessionState,  newSession} from "../state/session/sessionSlice";
import {manager} from "./sockets";

export default function sessionsNamespace() {
    manager.socket("/sessions")
        .on("connect", () => {
            console.log("connected");
            manager.socket("/sessions").emit("get_sessions");
        })
        .on("sessions", (sessions: SessionState[]) => {
            console.log("sessions", sessions);
            store.dispatch(sessionList(sessions));
        })
        .on("new_session", (session: SessionState) => {
            console.log("new_session", session);
            store.dispatch(newSession(session));
        });
}

function createSession(session: { name: string, cars: string[] }) {
    manager.socket("/sessions").emit("new_session", session);
}

export {createSession};