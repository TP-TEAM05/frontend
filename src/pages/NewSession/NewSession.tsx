import React from "react";
import AvailableCarsTable from "components/AvailableCarsTable/AvailableCarsTable";

function NewSession() {
    return (
        <div className="new-session max-w-xl px-2 mx-auto">
            <h1 className="text-primary text-2xl font-semibold text-center pt-8 pb-6">New Session</h1>

            <AvailableCarsTable/>
        </div>
    );
}

export default NewSession;