import React from "react";
import {useParams} from "react-router-dom";
import {useSelector} from "react-redux";
import {RootState} from "../../state/store";
import { Navigate } from "react-router-dom";

export default function Session() {
    const {id} = useParams();

    const session = useSelector((state: RootState) => {
        return state.sessions.sessions.find((session) => session.id.toString() === id)
    });

    if (session === undefined) {
        return <Navigate to="/" />;
    }

    return (
        <div className="new-session">
            <div className="w-screen flex justify-center pt-2 pb-2 border-b-2 border-stone-300">
                <h1 className="text-center text-stone-800">{session.name}</h1>
            </div>
        </div>
    );
}
