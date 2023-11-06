import React, {useState} from "react";
import AvailableCarsTable from "components/AvailableCarsTable/AvailableCarsTable";
import {createSession} from "sockets/sessions";
import { useNavigate } from "react-router-dom";

function NewSession() {
    const navigate = useNavigate();

    const [sessionName, setSessionName] = useState('');
    const [selectedCars, setSelectedCars] = useState([] as string[]);

    function create() {
        let session = { name: sessionName, cars: selectedCars } as { name: string, cars: string[] };
        createSession(session);
        navigate('/');
    }

    return (
        <div className="new-session max-w-xl px-2 mx-auto">
            <h1 className="text-primary text-2xl font-semibold text-center pt-8 pb-8">New Session</h1>

            <div className="rounded-md px-3 pb-1.5 pt-2.5 shadow-sm ring-1 ring-inset ring-gray-300 bg-white focus-within:ring-1 focus-within:ring-primary mb-8">
                <label htmlFor="session-name" className="block text-xs text-gray-900">
                    Session name
                </label>
                <input
                    type="text"
                    name="session-name"
                    id="session-name"
                    value={sessionName}
                    onChange={(e) => setSessionName(e.target.value)}
                    maxLength={255}
                    className="block w-full border-0 p-0 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                />
            </div>


            <AvailableCarsTable selectedCars={selectedCars} setSelectedCars={setSelectedCars} />

            <div className="flex justify-center pt-8 pb-16">
                <button className="primary-button px-10" onClick={() => create()}>Create session</button>
            </div>

        </div>
    );
}

export default NewSession;