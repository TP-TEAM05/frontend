import {useSelector} from "react-redux";
import {RootState} from "../../state/store";

export default function AvailableCarsTable() {
    const cars = useSelector((state: RootState) => state.cars.cars);

    return (
        <div>
            <table>
                <thead>
                    <tr>
                        <th>Vin</th>
                        <th>Color</th>
                        <th>Name</th>
                        <th>FW version</th>
                        <th>Connected</th>
                    </tr>
                </thead>
                <tbody>
                {cars.map((car) =>
                    <tr key={car.vin}>
                        <td>{car.vin}</td>
                        <td>{car.color}</td>
                        <td>{car.name}</td>
                        <td>{car.firmware_version}</td>
                        <td>{car.connected ? 'true' : 'false'}</td>
                    </tr>
                )}
                </tbody>
            </table>

        </div>
    );
}
