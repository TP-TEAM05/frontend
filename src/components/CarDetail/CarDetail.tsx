import React from "react";
import {useSelector} from "react-redux";
import {RootState} from "state/store";
import {ReactComponent as RacingCar} from "assets/racing_car.svg";

function CarDetail(props: { vin: string }) {
    const car = useSelector((state: RootState) => {
        return state.cars.cars.find((car) => car.vin === props.vin)
    });

    if (car === undefined) {
        return <div/>;
    }

    return (
        <div className="CarDetail">
            <div className="flex items-center">
                <div className="flex">
                    <div className="w-3 h-3 mr-3 rounded-full" style={{"background": car.color}}>&nbsp;</div>
                </div>
                <div className="flex items-baseline">
                    <h2 className="text-primary font-semibold text-start leading-tight text-2xl mr-1">{car.name}</h2>
                    <span className="block italic text-xs leading-tight text-neutral-500">{car.vin}</span>
                </div>
            </div>
            <div className="my-9 flex flex-col items-center justify-center">
                <div className="text-center text-stone-800">48.154015, 17.071135</div>
                <span className="text-xs text-stone-800 mt-8 mb-1">0°</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="27" height="27" viewBox="0 0 27 27" fill="none">
                    <circle cx="13.5" cy="13.5" r="13.5" fill="#EAEAEA"/>
                    <path d="M14 0L17.4641 13.5H10.5359L14 0Z" fill="#C33434"/>
                    <path d="M14 27L17.4641 13.5H10.5359L14 27Z" fill="#CACACA"/>
                </svg>
                <span className="mt-6">1.00 m</span>
                <div className="w-px h-6 bg-stone-800 mb-1"></div>
                <div className="relative">
                    <RacingCar fill={car.color} width="128" height="128" opacity={!car.connected ? "0.2" : "1"}/>
                    {!car.connected ?
                        <span className="absolute text-stone-800 italic text-xl -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2">Offline</span>
                    : ''}
                </div>
                <div className="w-px h-6 bg-stone-800 mt-1"></div>
                <span>1.00 m</span>
                <span className="text-4xl text-primary mt-7">0.0</span>
                <span className="text-sm">km/h</span>
            </div>
            <div className="flex justify-center">
                <button className="secondary-button w-48 flex justify-center items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" className="bi bi-camera-video mr-2" viewBox="0 0 16 16">
                        <path fillRule="evenodd" d="M0 5a2 2 0 0 1 2-2h7.5a2 2 0 0 1 1.983 1.738l3.11-1.382A1 1 0 0 1 16 4.269v7.462a1 1 0 0 1-1.406.913l-3.111-1.382A2 2 0 0 1 9.5 13H2a2 2 0 0 1-2-2V5zm11.5 5.175 3.5 1.556V4.269l-3.5 1.556v4.35zM2 4a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h7.5a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1H2z"/>
                    </svg>
                    Camera View
                </button>
            </div>
        </div>
    );
}

export default CarDetail;