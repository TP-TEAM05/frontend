import {carList, CarState} from "state/car/carSlice";
import {store} from "state/store";
import {Message} from "./sockets";
import {convertObjAttributes} from "../utils";

export default function carsNamespace(data: Message) {
    switch (data.endpoint) {
        case "list": listCars(data.body); break;
        default:
            console.log("car: unknown endpoint", data.endpoint);
    }
}

function listCars(body: Record<string, any>) {
    let cars: CarState[] = body.map((i: object) => {
        let obj = convertObjAttributes(i);
        obj.connected = true;
        return obj;
    }) as CarState[];
    console.log("cars", cars);
    store.dispatch(carList(cars));
}