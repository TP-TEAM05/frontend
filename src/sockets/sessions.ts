import {store} from "state/store";
import {addSession, sessionList, SessionState} from "state/session/sessionSlice";
import {manager, Message} from "./sockets";
import {convertObjAttributes} from "../utils";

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
    let sessions: SessionState[] = body.map((i: object) => convertObjAttributes(i)) as SessionState[];
    console.log("sessions", sessions);
    store.dispatch(sessionList(sessions));
}

export function getSession() {

}

export function createSession(session: { name: string, cars: string[] }, nf: Function) {
    navigate = nf;
    manager.send(JSON.stringify({
        namespace: "session",
        endpoint: "create",
        body: session
    }));
}

function newSession(body: any) {
    if (!body) return;
    let session: SessionState = convertObjAttributes(body) as SessionState;
    console.log("new_session", session);
    store.dispatch(addSession(session));
    if (!navigate) return;
    navigate(`/session/${session.id}`);
}
