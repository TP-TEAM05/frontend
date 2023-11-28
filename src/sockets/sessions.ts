import { store } from "state/store";
import {
  addSession,
  sessionList,
  SessionState,
} from "state/session/sessionSlice";
import { manager, Message } from "./sockets";
import { useCallback } from "react";
import { useValidateSession } from "validation/session";
import { useSessionOutputMapping } from "pages/NewSession/useOutputMapping";
import { convertObjAttributes } from "validation/utils";

let navigate: Function | null = null;

export default function sessionsNamespace(data: Message) {
  switch (data.endpoint) {
    case "list":
      listSessions(data.body);
      break;
    case "create":
      newSession(data.body);
      break;
    default:
      console.log("session: unknown endpoint", data.endpoint);
  }
}

function listSessions(body: any) {
  if (!body) return;
  let sessions: SessionState[] = body.map((s: any) => convertObjAttributes(s));
  store.dispatch(sessionList(sessions));
}

export function getSession() {}

export const useCreateSession = () => {
  const validate = useValidateSession();
  const outputMapping = useSessionOutputMapping();

  return useCallback(
    (session: Partial<SessionState>) => {
      const err = validate(session);

      console.log("err", err);

      const outputData = outputMapping(session);

      manager.send(
        JSON.stringify({
          namespace: "session",
          endpoint: "create",
          body: outputData,
        })
      );
    },
    [outputMapping, validate]
  );
};

function newSession(body: any) {
  if (!body) return;
  let session: SessionState = body;
  console.log("new_session", session);
  store.dispatch(addSession(session));
  if (!navigate) return;
  navigate(`/session/${session.id}`);
}
