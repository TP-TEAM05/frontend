import {useSelector} from "react-redux";
import {RootState} from "state/store";
import AvailableCar from "components/AvailableCar/AvailableCar";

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
                <AvailableCar key={car.vin} vin={car.vin} selectedCars={props.selectedCars} setSelectedCars={props.setSelectedCars} toggleCarSelection={toggleCarSelection} showCheckBox={true}/>
            )}

        </div>
    );
}
