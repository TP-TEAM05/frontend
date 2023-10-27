import {Manager} from "socket.io-client";
import carsNamespace from "./cars";

console.log(process.env);

const manager = new Manager(process.env.REACT_APP_WS_SERVER);

export default class Sockets {
    static bindSockets = () => {
        carsNamespace(manager);
    }
}