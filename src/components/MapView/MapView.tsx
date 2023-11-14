import React, {useState} from "react";
import {DivIcon, Util} from "leaflet";
import ReactDOMServer from "react-dom/server";
import {ReactComponent as RacingCar} from "assets/racing_car.svg";
import {LayersControl, MapContainer, Marker, Popup, TileLayer} from "react-leaflet";
import {SessionState} from "state/session/sessionSlice";

export default function MapView(props: { session: SessionState, setViewMode: React.Dispatch<React.SetStateAction<string>> }) {
    const session = props.session;

    let [rotation, setRotation] = useState(0);

    document.onkeydown = function (e) {
        if (e.key === 'd') {
            setRotation(rotation + 5);
        } else if (e.key === 'a') {
            setRotation(rotation - 5);
        }
    };

    return (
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
                                <RacingCar fill={car.color}
                                           transform={"rotate(" + Util.formatNum(rotation, 0) + ")"}/>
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
            <button className="button all-cars-data secondary-button absolute top-3 right-20 px-2 text-base shadow-sm" onClick={() => props.setViewMode('all')}>
                All cars data
            </button>
        </MapContainer>
    );
}
