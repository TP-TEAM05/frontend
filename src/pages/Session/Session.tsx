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
        <div className="new-session max-w-xl px-2 mx-auto">
            <h1 className="text-primary text-2xl font-semibold text-center pt-8 pb-8">{session.name}</h1>


        </div>
    );
}
