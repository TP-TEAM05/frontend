import {store} from "state/store";
import {addSession, sessionList, SessionState} from "state/session/sessionSlice";
import {manager, Message} from "./sockets";
import sessionValidation, {sessionsValidation} from "validation/session";
import {CarState} from "state/car/carSlice";

let navigate: Function|null = null;

export default function sessionsNamespace(data: Message) {
    switch (data.endpoint) {
        case "list": listSessions(data.body); break;
        case "create": newSession(data.body); break;
        default:
            console.log("session: unknown endpoint", data.endpoint);
    }
}

function listSessions(body: any) {
    if (!body) return;
    let sessions: SessionState[] = sessionsValidation(body);
    console.log("sessions", sessions);
    store.dispatch(sessionList(sessions));
}

export function getSession() {

}

export function createSession(name: string, cars: CarState[], nf: Function) {
    navigate = nf;
    let session: any = sessionValidation({ name: name, cars: cars });
    session.cars = cars.map((i: CarState) => i.vin);
    manager.send(JSON.stringify({
        namespace: "session",
        endpoint: "create",
        body: session
    }));
}

function newSession(body: any) {
    if (!body) return;
    let session: SessionState = sessionValidation(body);
    console.log("new_session", session);
    store.dispatch(addSession(session));
    if (!navigate) return;
    navigate(`/session/${session.id}`);
}
