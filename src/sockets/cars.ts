import {Manager} from "socket.io-client";
import {carConnected, carDisconnected, carList, CarState} from "../state/car/carSlice";
import {store} from "../state/store";

export default function carsNamespace(manager: Manager) {
    manager.socket("/cars")
        .on("connect", () => {
            console.log("connected");
            manager.socket("/cars").emit("get_cars");
        })
        .on("car_connected", (car: CarState) => {
            console.log("car_connected", car);
            store.dispatch(carConnected(car));
        })
        .on("car_disconnected", (vin: string) => {
            console.log("car_disconnected", vin);
            store.dispatch(carDisconnected(vin));
        })
        .on("disconnect", () => {
            console.log("disconnected");
        })
        .on("cars", (cars: CarState[]) => {
            console.log("cars", cars);
            store.dispatch(carList(cars));
        });
}