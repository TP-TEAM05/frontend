import {carList} from "state/car/carSlice";
import {store} from "state/store";
import {Message} from "./sockets";
import {carsValidation} from "validation/car";

export default function carsNamespace(data: Message) {
    switch (data.endpoint) {
        case "list": listCars(data.body); break;
        default:
            console.log("car: unknown endpoint", data.endpoint);
    }
}

function listCars(body: any) {
    let cars = carsValidation(body);
    console.log("cars", cars);
    store.dispatch(carList(cars));
}
