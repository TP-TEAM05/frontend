import React, { useState } from "react";
import { useSelector } from "react-redux";
import { RootState } from "state/store";
import AvailableSession from "components/AvailableSession/AvailableSession";
import { useNavigate } from "react-router-dom";

export default function LoadSession() {
  const sessions = useSelector((state: RootState) => state.sessions.sessions);
  const [selectedSessionId, setSelectedSessionId] = useState(-1);
  const navigate = useNavigate();

  console.log("sessions", sessions);

  return (
    <div className="load-session max-w-xl px-2 mx-auto">
      <h1 className="text-primary text-2xl font-semibold text-center pt-8 pb-6">
        Load Session
      </h1>
      <div>
        {sessions?.length === 0 && (
          <p className="text-center py-8">No sessions available</p>
        )}
        {sessions.map((session) => (
          <AvailableSession
            key={session.id}
            session={session}
            selectedSessionId={selectedSessionId}
            setSelectedSessionId={setSelectedSessionId}
          />
        ))}
      </div>
      <div className="flex justify-center pt-8 pb-16">
        <button
          className="primary-button px-10"
          disabled={selectedSessionId === -1}
          onClick={() => navigate(`/session/${selectedSessionId}`)}
        >
          Load session
        </button>
      </div>
    </div>
  );
}
