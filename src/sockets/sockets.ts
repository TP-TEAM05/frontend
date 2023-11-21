import carsNamespace from "./cars";
import sessionsNamespace from "./sessions";

export const manager = new WebSocket(process.env.REACT_APP_WS_SERVER_GO as string);

export interface Message {
    namespace: string,
    endpoint: string,
    body: object,
    error?: object
}

export default class Sockets {
    static bindSockets = () => {
        manager.onopen = () => {
            console.log("connected to go backend");
            manager.send(JSON.stringify({
                namespace: "car",
                endpoint: "list",
                body: {}
            }));
            manager.send(JSON.stringify({
                namespace: "session",
                endpoint: "list",
                body: {}
            }));
        }

        manager.onmessage = (message) => {
            console.log("message", message.data);
            if (message.data === undefined) {
                console.log("invalid message", message.data);
                return;
            }
            let data: Message = JSON.parse(message.data);

            switch (data.namespace) {
                case "car": carsNamespace(data); break;
                case "session": sessionsNamespace(data); break;
                default:
                    console.log("unknown namespace", data.namespace);
            }
        }
    }
}