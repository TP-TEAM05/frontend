import {useDispatch, useSelector} from "react-redux";
import {RootState} from "../../state/store";
import {setVin} from "../../state/car/carSlice";

export default function Test() {
    const car = useSelector((state: RootState) => state.car.vin);
    const dispatch = useDispatch();

    return (
        <div>
            <h1>Test</h1>
            <p>{car}</p>

            <input type="text" onChange={(e) => {
                dispatch(setVin(e.target.value));
            }} />

        </div>
    );
}
