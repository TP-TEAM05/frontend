import React, { useMemo } from 'react';
import { ReactComponent as RacingCar } from 'assets/racing_car.svg';
import { ReactComponent as SatelliteIcon } from 'assets/icons/satellite.svg';
import { ReactComponent as XIcon } from 'assets/icons/x.svg';
import { CarState } from 'state/carSlice';
import { ReactComponent as ControllerIcon } from 'assets/icons/controller.svg';
import { ReactComponent as CompassIcon } from 'assets/icons/compass.svg';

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

	const isControlledByUser =
		car.vehicleState?.is_controlled_by_user || (props.controlledCarVin === car.vin && connected);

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
				{isControlledByUser && <ControllerIcon />}
			</div>
			<div className="my-8 flex flex-col items-center justify-center">
				<div className="text-center text-stone-800 text-sm">
					{car.vehicleState?.gps_available ? (
						<>
							{car.vehicleState?.latitude ?? '0.00'}, {car.vehicleState?.longitude ?? '0.00'}
							<br />
							&plusmn; {((car.vehicleState?.gps_horizontal_accuracy ?? 0) / 1000).toFixed(2)} m
							<SatelliteIcon className="inline-block ms-3 me-1" height={16} />
							{car.vehicleState?.gps_satellite_count ?? 0}
						</>
					) : (
						'GPS Unavailable'
					)}
				</div>
				<span className="text-xs text-stone-800 mt-6 mb-1">
					{car.vehicleState?.gps_direction.toFixed(0) ?? '0'}°
				</span>
				<CompassIcon />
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
				<span className="mt-1 text-sm">
					Voltage0: {car.vehicleState?.voltage0.toFixed(2) ?? '0.00'} V
				</span>
				<span className="mt-1 text-sm">
					Voltage1: {car.vehicleState?.voltage1.toFixed(2) ?? '0.00'} V
				</span>
				<span className="mt-1 text-sm">
					Voltage2: {car.vehicleState?.voltage2.toFixed(2) ?? '0.00'} V
				</span>

				<span className="text-4xl text-primary mt-7">
					{car.vehicleState?.speed?.toFixed(2) ?? '0.00'}
				</span>
				<span className="text-sm">km/h</span>
			</div>
			<div className="flex flex-col justify-center items-center">
				{isControlledByUser ? (
					<button
						className="flex items-center mt-1 font-semibold text-stone-500"
						onClick={() => props.setControlledCarVin('')}>
						<span>Controlled</span>
						<XIcon className="text-red-700" />
					</button>
				) : (
					<button
						className="button secondary-button w-48"
						onClick={() => props.setControlledCarVin(car.vin)}
						disabled={!connected}>
						Take control
					</button>
				)}
			</div>
		</div>
	);
}
