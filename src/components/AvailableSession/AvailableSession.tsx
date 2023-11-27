import React from "react";
import {useSelector} from "react-redux";
import {RootState} from "state/store";
import {formatDateTime} from "utils";

function AvailableSession(props: { id: number, selectedSessionId: number, setSelectedSessionId: (id: number) => void}) {
    const session = useSelector((state: RootState) => {
        return state.sessions.sessions.find((session) => session.id === props.id)
    });

    if (session === undefined) {
        return <div/>;
    }

    return (
        <div className="AvailableSession">
            <section key={session.id}
                     className={"flex items-center justify-between p-4 bg-white columns-12 mb-4 rounded-lg shadow-[0_0_6px_0_rgba(0,0,0,0.15)] cursor-pointer " + ((props.selectedSessionId === session.id) ? "border-2 border-primary" : "")}
                     onClick={() => props.setSelectedSessionId(props.selectedSessionId === session.id ? -1 : session.id)}>
                <div className="flex flex-1">
                    <h2 className="text-primary font-semibold text-base leading-tight">{session.name}</h2>
                </div>
                <div className="flex flex-1">
                    {session.cars.length} {session.cars.length === 1 ? 'car' : 'cars'}
                </div>
                <div className="flex-1 flex flex-col">
                    <span className="block italic text-xs leading-tight text-neutral-500">Created at</span>
                    <span className="leading-tight">{formatDateTime(session.created_at)}</span>
                </div>
                {/*{props.showCheckBox &&*/}
                {/*    <div className="flex-1 flex justify-end items-center">*/}
                {/*        <input type="checkbox"*/}
                {/*               className="form-checkbox"*/}
                {/*               checked={props.selectedCars?.includes(car.vin)}*/}
                {/*               onChange={() => props.toggleCarSelection ? props.toggleCarSelection(car.vin) : () => {}}*/}
                {/*               name={'session-' + car.vin} id={'session-' + car.vin}/>*/}
                {/*        <label className="text-xs ms-1" htmlFor={'session-' + car.vin}>Add to session</label>*/}
                {/*    </div>}*/}
            </section>
        </div>
    );
}

export default AvailableSession;