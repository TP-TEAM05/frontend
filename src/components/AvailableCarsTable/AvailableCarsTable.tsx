import {useSelector} from "react-redux";
import {RootState} from "state/store";
import AvailableCar from "components/AvailableCar/AvailableCar";
import {CarState} from "state/car/carSlice";

export default function AvailableCarsTable(props: { selectedCars: CarState[], setSelectedCars: (selectedCars: CarState[]) => void }) {
    const cars = useSelector((state: RootState) => state.cars.cars);

    function toggleCarSelection(vin: string) {
        if (props.selectedCars.find((car) => car.vin === vin)) {
            props.setSelectedCars(
                props.selectedCars.filter(
                    (car) => car.vin !== vin
                )
            );
        } else {
            let car = cars.find((car) => car.vin === vin);
            console.log([...props.selectedCars, car!])
            props.setSelectedCars([...props.selectedCars, car!]);
        }
    }

    return (
        <div>
            {cars.length === 0 && <p className="text-center py-8">No cars available</p>}
            {cars.map((car) =>
                <AvailableCar key={car.vin} car={car} selectedCars={props.selectedCars} setSelectedCars={props.setSelectedCars} toggleCarSelection={toggleCarSelection} showCheckBox={true}/>
            )}

        </div>
    );
}
