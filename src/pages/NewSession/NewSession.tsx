import React, {useState} from "react";
import AvailableCarsTable from "components/AvailableCarsTable/AvailableCarsTable";
import {createSession} from "sockets/sessions";
import { useNavigate } from "react-router-dom";
import {CarState} from "state/car/carSlice";
import {ZodError} from "zod";
import {dropError, getErrors, hasError} from "validation/error";

export default function NewSession() {
    let navigate = useNavigate();

    const [sessionName, setSessionName] = useState('');
    const [selectedCars, setSelectedCars] = useState([] as CarState[]);

    const [error, setError] = useState(null as ZodError|null);

    function create() {
        try {
            console.log(selectedCars);
            createSession(sessionName, selectedCars, navigate);
        } catch (e) {
            if (e instanceof ZodError) {
                setError(e);
                console.log(e);
            } else {
                console.log('Unknown error');
                console.log(e);
            }
        }
    }

    return (
        <div className="new-session max-w-xl px-2 mx-auto">
            <h1 className="text-primary text-2xl font-semibold text-center pt-8 pb-8">New Session</h1>

            <div className="mb-8">
                <div className={"rounded-md px-3 pt-2.5 pb-1.5 shadow-sm ring-1 ring-inset ring-gray-300 bg-white focus-within:ring-1 focus-within:ring-primary" +
                    (hasError(error, 'name') ? ' ring-red-600' : '')}>
                    <label htmlFor="session-name" className="block text-xs text-gray-900">
                        Session name
                    </label>
                    <input
                        type="text"
                        name="session-name"
                        id="session-name"
                        value={sessionName}
                        onChange={(e) => {
                            setSessionName(e.target.value);
                            if (hasError(error, 'name')) {
                                dropError(error, 'name', setError);
                            }
                        }}
                        maxLength={255}
                        className="block w-full border-0 p-0 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                    />
                </div>
                {getErrors(error, 'name').map((e, i) =>
                    <div key={"error-" + i} className="text-sm text-red-600">{e.message}</div>
                )}
            </div>


            {getErrors(error, 'cars').map((e, i) =>
                <div key={"error-" + i} className="text-sm text-red-600 mb-2">{e.message}</div>
            )}
            <AvailableCarsTable selectedCars={selectedCars} setSelectedCars={setSelectedCars} />

            <div className="flex justify-center pt-8 pb-16">
                <button className="primary-button px-10" onClick={() => create()}>Create session</button>
            </div>

        </div>
    );
}
