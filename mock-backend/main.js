/** RUN WITH: node main.js */

import {Server} from "socket.io";

const io = new Server({ /* options */});

let cars = [];

let nsp = io.of('/cars');

nsp.on("connection", (socket) => {
    console.log("a user connected");
    console.log(socket.id);
    socket.on("disconnect", () => {
        console.log("user disconnected");
    });
    socket.on("get_cars", (getCarsSocket) => {
        console.log("get_cars");
        nsp.to(socket.id).emit("cars", cars);
    });

});

let i = 1;
setInterval(() => {
    let car = {
        vin: 'CARF11757U' + (i).toString().padStart(7, '0'),
        name: 'Car ' + i++,
        color: ['#ff0000', '#00ff00', '#0000ff'][Math.floor(Math.random() * 3)],
        firmware_version: '1.0.0',
        connected: true
    };
    cars.push(car);
    nsp.emit("car_connected", car);
    console.log("car_connected", car);
}, 10000);


setInterval(() => {
    if (cars.length === 0) {
        return;
    }
    let index = Math.floor(Math.random() * cars.length);
    let car = cars[index];
    car.connected = !car.connected;
    if (car.connected) {
        nsp.emit("car_connected", car);
    } else {
        nsp.emit("car_disconnected", car.vin);
    }
}, 3000);


io.listen(3333, {
    cors: {
        origin: "http://localhost:3000",
    }
});