import React, { useMemo } from 'react';
import { ReactComponent as RacingCar } from 'assets/racing_car.svg';
import { CarState } from 'state/car/carSlice';
import ControllerIcon from 'components/ControllerIcon/ControllerIcon';

export default function CarDetail(props: {
	car: CarState;
	controlledCarVin: string;
	setControlledCarVin: (vin: string) => void;
}) {
	const car = props.car;

	if (car === undefined) {
		return <div />;
	}

	const connected = useMemo(() => {
		const t = new Date();
		t.setSeconds(t.getSeconds() - 2);

		const tc = car.vehicleState?.timestamp;
		if (tc === undefined) {
			return false;
		}
		return tc > t.getTime() / 1000;
	}, [car]);

	return (
		<div className="CarDetail">
			<div className="flex items-center">
				<div className="flex">
					<div className="w-3 h-3 mr-3 rounded-full" style={{ background: car.color }}>
						&nbsp;
					</div>
				</div>
				<div className="flex items-baseline">
					<h2 className="text-primary font-semibold text-start leading-tight text-xl mr-1">
						{car.name}
					</h2>
					<span className="block italic text-xs leading-tight text-neutral-500">{car.vin}</span>
				</div>
				{props.controlledCarVin === car.vin && connected && <ControllerIcon />}
			</div>
			<div className="my-8 flex flex-col items-center justify-center">
				<div className="text-center text-stone-800 text-sm">
					{car.vehicleState?.latitude ?? '0.00'}, {car.vehicleState?.longitude ?? '0.00'}
				</div>
				<span className="text-xs text-stone-800 mt-6 mb-1">
					{car.vehicleState?.gps_direction.toFixed(0) ?? '0'}°
				</span>
				<svg
					xmlns="http://www.w3.org/2000/svg"
					width="27"
					height="27"
					viewBox="0 0 27 27"
					fill="none">
					<circle cx="13.5" cy="13.5" r="13.5" fill="#EAEAEA" />
					<path d="M14 0L17.4641 13.5H10.5359L14 0Z" fill="#C33434" />
					<path d="M14 27L17.4641 13.5H10.5359L14 27Z" fill="#CACACA" />
				</svg>
				<span className="mt-6 text-sm">
					Lidar: {car.vehicleState?.front_lidar.toFixed(2) ?? '0.00'} cm
				</span>
				<span className="mt-1 text-sm">
					US: {car.vehicleState?.front_ultrasonic.toFixed(2) ?? '0.00'} cm
				</span>
				<div className="w-px h-5 bg-stone-800 mb-1"></div>
				<div className="relative">
					<RacingCar fill={car.color} width="128" height="128" opacity={!connected ? '0.2' : '1'} />
					{!connected ? (
						<span className="absolute text-stone-800 italic text-xl -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2">
							Offline
						</span>
					) : (
						''
					)}
				</div>
				<div className="w-px h-5 bg-stone-800 mt-1"></div>
				<span className="text-sm">
					US: {car.vehicleState?.rear_ultrasonic.toFixed(2) ?? '0.00'} cm
				</span>
				<span className="text-4xl text-primary mt-7">
					{car.vehicleState?.speed?.toFixed(2) ?? '0.00'}
				</span>
				<span className="text-sm">km/h</span>
			</div>
			<div className="flex flex-col justify-center items-center">
				<button className="button secondary-button w-48">
					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="20"
						height="20"
						fill="currentColor"
						className="bi bi-camera-video mr-2"
						viewBox="0 0 16 16">
						<path
							fillRule="evenodd"
							d="M0 5a2 2 0 0 1 2-2h7.5a2 2 0 0 1 1.983 1.738l3.11-1.382A1 1 0 0 1 16 4.269v7.462a1 1 0 0 1-1.406.913l-3.111-1.382A2 2 0 0 1 9.5 13H2a2 2 0 0 1-2-2V5zm11.5 5.175 3.5 1.556V4.269l-3.5 1.556v4.35zM2 4a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h7.5a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1H2z"
						/>
					</svg>
					Camera View
				</button>
				{props.controlledCarVin === car.vin && connected ? (
					<button
						className="flex items-center mt-1 font-semibold text-stone-500"
						onClick={() => props.setControlledCarVin('')}>
						<span>Controlled</span>
						<svg
							xmlns="http://www.w3.org/2000/svg"
							width="28"
							height="28"
							fill="currentColor"
							className="text-red-700 bi bi-x"
							viewBox="0 0 16 16">
							<path d="M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708z" />
						</svg>
					</button>
				) : (
					<button
						className="mt-1 font-semibold text-primary"
						onClick={() => props.setControlledCarVin(car.vin)}
						disabled={!connected}>
						Take control
					</button>
				)}
			</div>
		</div>
	);
}
