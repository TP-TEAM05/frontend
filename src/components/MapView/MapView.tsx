import React from 'react';
import { DivIcon, Util } from 'leaflet';
import ReactDOMServer from 'react-dom/server';
import { ReactComponent as RacingCar } from 'assets/racing_car.svg';
import { Circle, LayersControl, MapContainer, Marker, TileLayer } from 'react-leaflet';
import { SessionState, SessionViewMode } from 'state/session/sessionSlice';
import { useSetViewMode } from 'sockets/sessions';

export default function MapView(props: {
	session: SessionState;
	detailedCarVin: string | null;
	setDetailedCarVin: React.Dispatch<React.SetStateAction<string | null>>;
}) {
	const session = props.session;

	const setViewMode = useSetViewMode();

	function changeViewMode(viewMode: SessionViewMode) {
		setViewMode(viewMode);
	}

	return (
		<MapContainer
			style={{ overflow: 'hidden' }}
			center={[48.15414, 17.071246]}
			zoom={19}
			maxZoom={23}
			scrollWheelZoom={false}>
			<LayersControl position="topright">
				<LayersControl.BaseLayer name={'OpenStreetMap'}>
					<TileLayer
						maxNativeZoom={19}
						maxZoom={23}
						attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
						url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
					/>
				</LayersControl.BaseLayer>
				<LayersControl.BaseLayer name={'Google Satellite'} checked={true}>
					<TileLayer
						maxNativeZoom={22}
						maxZoom={23}
						attribution="&copy; Google"
						url="https://mt2.google.com/vt/lyrs=s&x={x}&y={y}&z={z}"
					/>
				</LayersControl.BaseLayer>
				<LayersControl.BaseLayer name={'Google Hybrid'}>
					<TileLayer
						maxNativeZoom={22}
						maxZoom={23}
						attribution="&copy; Google"
						url="https://mt2.google.com/vt/lyrs=y&x={x}&y={y}&z={z}"
					/>
				</LayersControl.BaseLayer>
				<LayersControl.BaseLayer name={'Google Road'}>
					<TileLayer
						maxNativeZoom={22}
						maxZoom={23}
						attribution="&copy; Google"
						url="https://mt2.google.com/vt/lyrs=m&x={x}&y={y}&z={z}"
					/>
				</LayersControl.BaseLayer>
			</LayersControl>

			{session.cars.map(
				(car) =>
					car.vehicleState?.gps_available &&
					car.vehicleState?.latitude !== undefined && (
						<div key={car.vin}>
							{car.vin == props.detailedCarVin && (
								<Circle
									center={[car.vehicleState?.latitude, car.vehicleState?.longitude]}
									radius={(car.vehicleState?.gps_horizontal_accuracy ?? 0) / 1000}
									pathOptions={{ color: '#238eff', weight: 2, fillOpacity: 0.4 }}
								/>
							)}
							<Marker
								eventHandlers={{
									click: () => {
										props.setDetailedCarVin(car.vin);
									}
								}}
								position={[car.vehicleState?.latitude, car.vehicleState?.longitude]}
								icon={
									new DivIcon({
										className: 'marker',
										html: ReactDOMServer.renderToString(
											<div className="marker">
												<RacingCar
													fill={car.color}
													transform={
														'rotate(' + Util.formatNum(car.vehicleState?.gps_direction, 0) + ')'
													}
												/>
											</div>
										),
										iconSize: [50, 50],
										iconAnchor: [25, 25]
									})
								}></Marker>
						</div>
					)
			)}
			<button
				className="button all-cars-data secondary-button absolute top-3 right-52 px-2 text-base shadow-sm"
				onClick={() => changeViewMode('session-data')}>
				<svg
					xmlns="http://www.w3.org/2000/svg"
					width="16"
					height="16"
					fill="currentColor"
					className="bi bi-bar-chart-fill mr-2"
					viewBox="0 0 16 16">
					<path d="M1 11a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1zm5-4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1zm5-5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1z" />
				</svg>
				Session data
			</button>
			<button
				className="button all-cars-data secondary-button absolute top-3 right-20 px-2 text-base shadow-sm"
				onClick={() => changeViewMode('all-cars')}>
				All cars data
			</button>
		</MapContainer>
	);
}
