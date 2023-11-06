import {useSelector} from "react-redux";
import {RootState} from "state/store";
import {useState} from "react";

export default function AvailableCarsTable(props: { selectedCars: string[], setSelectedCars: (selectedCars: string[]) => void }) {
    const cars = useSelector((state: RootState) => state.cars.cars);



    function toggleCarSelection(vin: string) {
        if (props.selectedCars.includes(vin)) {
            props.setSelectedCars(
                props.selectedCars.filter(
                    (carVin) => carVin !== vin
                )
            );
        } else {
            props.setSelectedCars([...props.selectedCars, vin]);
        }
    }

    return (
        <div>
            {cars.length === 0 && <p className="text-center py-8">No cars available</p>}
            {cars.map((car) =>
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
                    <div className="flex-1 flex justify-end items-center">
                        <input type="checkbox"
                               className="form-checkbox"
                               checked={props.selectedCars.includes(car.vin)}
                               onChange={() => toggleCarSelection(car.vin)}
                               name={'session-' + car.vin} id={'session-' + car.vin}/>
                        <label className="text-xs ms-1" htmlFor={'session-' + car.vin}>Add to session</label>
                    </div>
                </section>
            )}

        </div>
    );
}
