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
            <div className="my-10 flex flex-col items-center justify-center">
                <div className="text-center text-stone-800">48.154015, 17.071135</div>
                <span className="text-xs text-stone-800 mt-8 mb-1">0°</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="27" height="27" viewBox="0 0 27 27" fill="none">
                    <circle cx="13.5" cy="13.5" r="13.5" fill="#EAEAEA"/>
                    <path d="M14 0L17.4641 13.5H10.5359L14 0Z" fill="#C33434"/>
                    <path d="M14 27L17.4641 13.5H10.5359L14 27Z" fill="#CACACA"/>
                </svg>
                <span className="mt-6">1.00 m</span>
                <div className="w-px h-6 bg-stone-800 mb-1"></div>
                <RacingCar fill={car.color} width="128" height="128"/>
                <div className="w-px h-6 bg-stone-800 mt-1"></div>
                <span>1.00 m</span>
                <span className="text-5xl text-primary mt-7">0.0</span>
                <span>km/h</span>
            </div>
            <div className="flex justify-center">
                <button className="secondary-button w-48">
                    Camera View
                </button>
            </div>
        </div>
    );
}

export default CarDetail;