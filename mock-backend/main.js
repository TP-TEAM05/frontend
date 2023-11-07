/** RUN WITH: node main.js */

import {Server} from "socket.io";

const io = new Server({ /* options */});

let cars = [];

let nspcar = io.of('/cars');

nspcar.on("connection", (socket) => {
    console.log("a user connected");
    console.log(socket.id);
    socket.on("disconnect", () => {
        console.log("user disconnected");
    });
    socket.on("get_cars", () => {
        console.log("get_cars");
        nspcar.to(socket.id).emit("cars", cars);
    });

});

let i = 1;
let carint = setInterval(() => {
    let car = {
        vin: 'CARF11757U' + (i).toString().padStart(7, '0'),
        name: 'Car ' + i++,
        color: ['#FF41D5', '#00ACD2', '#75D65D', '#F0A83C'][Math.floor(Math.random() * 4)],
        connected: true
    };
    cars.push(car);
    nspcar.emit("car_connected", car);
    console.log("car_connected", car);
    if (i > 4) {
        clearInterval(carint);
    }
}, 10000);



setInterval(() => {
    if (cars.length === 0) {
        return;
    }
    let index = Math.floor(Math.random() * cars.length);
    let car = cars[index];
    car.connected = !car.connected;
    if (car.connected) {
        nspcar.emit("car_connected", car);
    } else {
        nspcar.emit("car_disconnected", car.vin);
    }
}, 3000);


io.listen(3333, {
    cors: {
        origin: "http://localhost:3000",
    }
});


let sessions = [];

let nspsession = io.of('/sessions');

nspsession.on("connection", (socket) => {
    socket.on("get_sessions", () => {
        console.log("get_sessions");
        nspsession.to(socket.id).emit("sessions", sessions);
    });
    socket.on("new_session", (s) => {

        let session = {
            id: sessions.length + 1,
            name: s.name,
            cars: s.cars.map(cvin =>
                cars.find(c => c.vin === cvin)
            ),
            created_at: new Date()
        };
        sessions.push(session);
        console.log("new_session", session);
        nspsession.emit("new_session", session);
    });
});