import React from "react";
import { useFormatDateTime } from "utils";
import { SessionState } from "state/session/sessionSlice";

export default function AvailableSession(props: {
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
            "flex flex-wrap items-center justify-between p-4 bg-white columns-12 mb-4 rounded-lg shadow-[0_0_6px_0_rgba(0,0,0,0.15)] cursor-pointer border-2 " +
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
        <div className="flex w-2/3 sm:w-2/5">
          <h2 className="text-primary font-semibold text-base leading-tight">
            {session.name}
          </h2>
        </div>
        <div className="flex justify-end sm:justify-start w-1/3 sm:w-1/5 pl-3">
            {session.cars.length} {session.cars.length === 1 ? 'car' : 'cars'}
        </div>
        <div className="flex justify-start sm:justify-end mt-3 sm:mt-0 w-full sm:w-2/5">
          <div className="flex flex-col">
            <span className="block italic text-xs leading-tight text-neutral-500">
              Created at
            </span>
            <span className="leading-tight">
              {formatDateTime(new Date(session.created_at))}
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
