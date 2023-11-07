import React, {useState} from "react";
import {Navigate, useParams} from "react-router-dom";
import {useSelector} from "react-redux";
import {RootState} from "../../state/store";
import {LayersControl, MapContainer, Marker, Popup, TileLayer} from "react-leaflet";
import 'leaflet/dist/leaflet.css';
import {DivIcon, Util} from "leaflet";
import ReactDOMServer from "react-dom/server";
import {ReactComponent as RacingCar} from "assets/racing_car.svg";
import availableCar from "../../components/AvailableCar/AvailableCar";
import AvailableCar from "../../components/AvailableCar/AvailableCar";

export default function Session() {
    const {id} = useParams();

    let [rotation, setRotation] = useState(0);

    const session = useSelector((state: RootState) => {
        return state.sessions.sessions.find((session) => session.id.toString() === id)
    });

    if (session === undefined) {
        return <Navigate to="/"/>;
    }

    document.onkeydown = function (e) {
        if (e.key === 'd') {
            setRotation(rotation + 5);
        } else if (e.key === 'a') {
            setRotation(rotation - 5);
        }
    };


    return (
        <div className="new-session max-w-screen">
            <div className="flex justify-center pt-2 pb-2 border-b border-b-neutral-300">
                <h1 className="text-center text-stone-800">{session.name}</h1>
            </div>

            <div className="flex">
                <MapContainer style={{'overflow': 'hidden'}} center={[48.154140, 17.071246]} zoom={19}
                              maxZoom={23} scrollWheelZoom={false}>
                    <LayersControl position="topright">
                        <LayersControl.BaseLayer
                            name={'OpenStreetMap'}
                            children={
                                <TileLayer
                                    maxNativeZoom={19}
                                    maxZoom={23}
                                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                                />
                            }/>
                        <LayersControl.BaseLayer
                            name={'Google Satellite'}
                            checked={true}
                            children={
                                <TileLayer
                                    maxNativeZoom={22}
                                    maxZoom={23}
                                    attribution='&copy; Google'
                                    url="https://mt2.google.com/vt/lyrs=s&x={x}&y={y}&z={z}"
                                />
                            }/>
                        <LayersControl.BaseLayer
                            name={'Google Hybrid'}
                            children={
                                <TileLayer
                                    maxNativeZoom={22}
                                    maxZoom={23}
                                    attribution='&copy; Google'
                                    url="https://mt2.google.com/vt/lyrs=y&x={x}&y={y}&z={z}"
                                />
                            }/>
                        <LayersControl.BaseLayer
                            name={'Google Road'}
                            children={
                                <TileLayer
                                    maxNativeZoom={22}
                                    maxZoom={23}
                                    attribution='&copy; Google'
                                    url="https://mt2.google.com/vt/lyrs=m&x={x}&y={y}&z={z}"
                                />
                            }/>
                    </LayersControl>

                    {session.cars.map((car, i) =>
                        <Marker
                            key={car.vin}
                            position={[48.154140 + i * 0.0001, 17.071246]}
                            icon={
                                new DivIcon({
                                    className: "marker",
                                    html: ReactDOMServer.renderToString(<div className="marker">
                                        <RacingCar fill={car.color} transform={"rotate(" + Util.formatNum(rotation, 0) + ")"} />
                                    </div>),
                                    iconSize: [50, 50],
                                    iconAnchor: [25, 25]
                                })
                            }>

                            <Popup>
                                {car.name}
                                <br/>
                                {car.vin}
                            </Popup>
                        </Marker>
                    )}
                </MapContainer>
                <div className="w-80 relative flex-grow-0 flex-shrink-0 flex-auto p-4">
                    <div>
                        {session.cars.map((car, i) =>
                            <AvailableCar key={car.vin} vin={car.vin} showCheckBox={false}/>
                        )}
                    </div>
                    <button className="primary-button absolute bottom-16 w-48 -translate-x-1/2 left-1/2 flex justify-center items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" className="bi bi-play-fill mr-1" viewBox="0 0 16 16">
                            <path d="m11.596 8.697-6.363 3.692c-.54.313-1.233-.066-1.233-.697V4.308c0-.63.692-1.01 1.233-.696l6.363 3.692a.802.802 0 0 1 0 1.393z"/>
                        </svg>
                        Start session
                    </button>
                </div>
            </div>
        </div>
    );
}
