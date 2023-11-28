import React from "react";
import { useFormatDateTime } from "utils";
import { SessionState } from "state/session/sessionSlice";

function AvailableSession(props: {
  session: SessionState;
  selectedSessionId: number;
  setSelectedSessionId: (id: number) => void;
}) {
  const formatDateTime = useFormatDateTime();
  const session = props.session;

  if (session === undefined) {
    return <div />;
  }

  return (
    <div className="AvailableSession">
      <section
        key={session.id}
        className={
          "flex items-center justify-between p-4 bg-white columns-12 mb-4 rounded-lg shadow-[0_0_6px_0_rgba(0,0,0,0.15)] cursor-pointer border-2 " +
          (props.selectedSessionId === session.id
            ? "border-primary"
            : "border-white")
        }
        onClick={() =>
          props.setSelectedSessionId(
            props.selectedSessionId === session.id ? -1 : session.id
          )
        }
      >
        <div className="flex flex-1">
          <h2 className="text-primary font-semibold text-base leading-tight">
            {session.name}
          </h2>
        </div>
        <div className="flex flex-1">
          {session.cars?.length} {session.cars?.length === 1 ? "car" : "cars"}
        </div>
        <div className="flex-1 flex flex-col">
          <span className="block italic text-xs leading-tight text-neutral-500">
            Created at
          </span>
          <span className="leading-tight">
            {formatDateTime(new Date(session.created_at))}
          </span>
        </div>
      </section>
    </div>
  );
}

export default AvailableSession;
