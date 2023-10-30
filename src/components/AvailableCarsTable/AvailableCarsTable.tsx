import {useSelector} from "react-redux";
import {RootState} from "state/store";
import {useState} from "react";

export default function AvailableCarsTable() {
    const cars = useSelector((state: RootState) => state.cars.cars);

    const [selectedCars, setSelectedCars] = useState([] as string[])

    if (selectedCars.find(
        (carVin) => cars.find(
            (car) => car.vin === carVin
        )?.connected === false)) {
        setSelectedCars(
            selectedCars.filter(
                (carVin) => cars.find(
                    (car) => car.vin === carVin
                )?.connected
            ));
    }

    function toggleCarSelection(vin: string) {
        if (selectedCars.includes(vin)) {
            setSelectedCars(
                selectedCars.filter(
                    (carVin) => carVin !== vin
                )
            );
        } else {
            setSelectedCars([...selectedCars, vin]);
        }
    }

    return (
        <div>
            {cars.length === 0 && <p className="text-center">No cars available</p>}
            {cars.map((car) =>
                    <div key={car.vin}
                         className={'flex justify-between p-4 bg-white columns-12 mb-4 border border-neutral-300 rounded-lg' +
                             (car.connected ? ' shadow-[0_0_6px_0_rgba(0,0,0,0.15)]' : '')}>
                        <div className="flex flex-1">
                            <div className="flex items-center">
                                <div className="w-4 h-4 mr-3 rounded-full" style={{"background": car.color}}>&nbsp;</div>
                            </div>
                            <div>
                                <div className="text-primary font-semibold text-base leading-tight">{car.name}</div>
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
                                   disabled={!car.connected}
                                   checked={selectedCars.includes(car.vin)}
                                   onChange={() => toggleCarSelection(car.vin)}
                                   name={'session-' + car.vin} id={'session-' + car.vin}/>
                            <label className="text-xs ms-1" htmlFor={'session-' + car.vin}>Add to session</label>
                        </div>
                    </div>
                // <tr key={car.vin}>
                //     <td>{car.vin}</td>
                //     <td>{car.color}</td>
                //     <td>{car.name}</td>
                //     <td>{car.firmware_version}</td>
                //     <td>{car.connected ? 'true' : 'false'}</td>
                // </tr>
            )}
            {/*<table>*/}
            {/*    <thead>*/}
            {/*        <tr>*/}
            {/*            <th>Vin</th>*/}
            {/*            <th>Color</th>*/}
            {/*            <th>Name</th>*/}
            {/*            <th>FW version</th>*/}
            {/*            <th>Connected</th>*/}
            {/*        </tr>*/}
            {/*    </thead>*/}
            {/*    <tbody>*/}
            {/*    {cars.map((car) =>*/}
            {/*        <tr key={car.vin}>*/}
            {/*            <td>{car.vin}</td>*/}
            {/*            <td>{car.color}</td>*/}
            {/*            <td>{car.name}</td>*/}
            {/*            <td>{car.firmware_version}</td>*/}
            {/*            <td>{car.connected ? 'true' : 'false'}</td>*/}
            {/*        </tr>*/}
            {/*    )}*/}
            {/*    </tbody>*/}
            {/*</table>*/}

        </div>
    );
}
