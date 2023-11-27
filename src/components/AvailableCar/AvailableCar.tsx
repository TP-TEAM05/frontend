import React from "react";
import {useSelector} from "react-redux";
import {RootState} from "state/store";
import {CarState} from "state/car/carSlice";

export default function AvailableCar(props: { vin: string, selectedCars?: CarState[], setSelectedCars?: (selectedCars: CarState[]) => void, toggleCarSelection?: (vin: string) => void, showCheckBox: boolean }) {
    const car = useSelector((state: RootState) => {
        return state.cars.cars.find((car) => car.vin === props.vin)
    });

    if (car === undefined) {
        return <div/>;
    }

    return (
        <div className="AvailableCar">
            <section key={car.vin}
                     className="flex justify-between p-4 bg-white columns-12 mb-4 rounded-lg  shadow-[0_0_6px_0_rgba(0,0,0,0.15)]">
                <div className="flex flex-1">
                    <div className="flex items-center">
                        <div className="w-4 h-4 mr-3 rounded-full" style={{"background": car.color}}>&nbsp;</div>
                    </div>
                    <div>
                        <h2 className="text-primary font-semibold text-base leading-tight">{car.name}</h2>
                        <div className={'italic text-xs leading-tight ' +
                            (car.connected ? 'text-green-600' : 'text-neutral-500')}>{car.connected ? 'Available' : 'Offline'}</div>
                    </div>
                </div>
                <div className="flex-1 flex flex-col">
                    <span className="block italic text-xs leading-tight text-neutral-500">VIN</span>
                    <span className="leading-tight">{car.vin}</span>
                </div>
                {props.showCheckBox &&
                <div className="flex-1 flex justify-end items-center">
                    <input type="checkbox"
                           className="form-checkbox focus:shadow-none focus:ring-0 focus:ring-offset-0 focus:ring-transparent rounded"
                           checked={props.selectedCars?.map((c) => c.vin).includes(car.vin)}
                           onChange={() => props.toggleCarSelection ? props.toggleCarSelection(car.vin) : () => {}}
                           name={'session-' + car.vin} id={'session-' + car.vin}/>
                    <label className="text-xs ms-1" htmlFor={'session-' + car.vin}>Add to session</label>
                </div>}
            </section>
        </div>
    );
}
