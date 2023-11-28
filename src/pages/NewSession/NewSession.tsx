import { useMemo, useState } from "react";
import AvailableCarsTable from "components/AvailableCarsTable/AvailableCarsTable";

import { ZodError } from "zod";
import { getErrors, hasError } from "validation/error";
import { SessionState } from "state/session/sessionSlice";
import { useCreateSession } from "sockets/sessions";

export default function NewSession() {
  const createSession = useCreateSession();

  const [session, setSession] = useState<Partial<SessionState>>({
    name: "",
    cars: [],
  });

  const [error, setError] = useState(null as ZodError | null);

  const errors = useMemo(() => {
    const carsErr = getErrors(error, "cars");
    const nameErr = getErrors(error, "name");
    return {
      cars: carsErr,
      name: nameErr,
    };
  }, [error]);

  return (
    <div className="new-session max-w-xl px-2 mx-auto">
      <h1 className="text-primary text-2xl font-semibold text-center pt-8 pb-8">
        New Session
      </h1>

      <div className="mb-8">
        <div
          className={
            "rounded-md px-3 pt-2.5 pb-1.5 shadow-sm ring-1 ring-inset ring-gray-300 bg-white focus-within:ring-1 focus-within:ring-primary" +
            (hasError(error, "name") ? " ring-red-600" : "")
          }
        >
          <label htmlFor="session-name" className="block text-xs text-gray-900">
            Session name
          </label>
          <input
            type="text"
            name="session-name"
            id="session-name"
            value={session.name!}
            onChange={(e) => {
              setSession({ ...session, name: e.target.value });
            }}
            maxLength={255}
            className="block w-full border-0 p-0 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
          />
        </div>
        {errors.name.map((e, i) => (
          <div key={"error-" + i} className="text-sm text-red-600">
            {e.message}
          </div>
        ))}
      </div>

      {errors.cars.map((e, i) => (
        <div key={"error-" + i} className="text-sm text-red-600 mb-2">
          {e.message}
        </div>
      ))}
      <AvailableCarsTable
        selectedCars={session.cars!}
        setSelectedCars={(c) => setSession({ ...session, cars: c })}
      />

      <div className="flex justify-center pt-8 pb-16">
        <button
          className="primary-button px-10"
          onClick={() => createSession(session)}
        >
          Create session
        </button>
      </div>
    </div>
  );
}
