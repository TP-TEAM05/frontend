import React from "react";
import {SessionState} from "state/session/sessionSlice";
import CarDetail from "components/CarDetail/CarDetail";
import AvailableCar from "components/AvailableCar/AvailableCar";
import {CarState} from "../../state/car/carSlice";

export default function CarSidePanel(props: { session: SessionState, detailedCar: CarState|null, setDetailedCar: React.Dispatch<React.SetStateAction<CarState|null>>, controlledCarVin: string, setControlledCarVin: (vin: string) => void }) {
    const session = props.session;

    return (
        <div className="w-80 relative flex-grow-0 flex-shrink-0 flex-auto p-4 border-l border-l-neutral-300">
            {props.detailedCar === null ?
                <>
                    <div>
                        {session.cars.map((car, i) => <div key={car.vin} className="cursor-pointer"
                                                           onClick={() => props.setDetailedCar(car)}>
                                <AvailableCar car={car} showCheckBox={false}/>
                            </div>
                        )}
                    </div>
                    <button
                        className="button primary-button absolute bottom-16 w-48 -translate-x-1/2 left-1/2">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor"
                             className="bi bi-play-fill mr-1" viewBox="0 0 16 16">
                            <path
                                d="m11.596 8.697-6.363 3.692c-.54.313-1.233-.066-1.233-.697V4.308c0-.63.692-1.01 1.233-.696l6.363 3.692a.802.802 0 0 1 0 1.393z"/>
                        </svg>
                        Start session
                    </button>
                </> :
                <>
                    <button className="text-stone-800 absolute top-2 right-2" onClick={() => props.setDetailedCar(null)}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-chevron-double-right" viewBox="0 0 16 16">
                            <path fillRule="evenodd" d="M3.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L9.293 8 3.646 2.354a.5.5 0 0 1 0-.708z"/>
                            <path fillRule="evenodd" d="M7.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L13.293 8 7.646 2.354a.5.5 0 0 1 0-.708z"/>
                        </svg>
                    </button>
                    <CarDetail car={props.detailedCar} controlledCarVin={props.controlledCarVin} setControlledCarVin={props.setControlledCarVin}/>
                </>
            }
        </div>
    );
}
