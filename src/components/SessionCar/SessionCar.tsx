import React from 'react';
import { CarState } from 'state/car/carSlice';

export default function SessionCar(props: { car: CarState }) {
	const car = props.car;

	if (car === undefined) {
		return <div />;
	}

	function isConnected(car: CarState) {
		const t = new Date();
		t.setSeconds(t.getSeconds() - 2);

		const tc = car.vehicleState?.timestamp;
		if (tc === undefined) {
			return false;
		}
		return new Date(tc).getTime() > t.getTime();
	}

	return (
		<div className="SessionCar">
			<section
				key={car.vin}
				className="flex items-center p-4 bg-white columns-12 mb-4 rounded-lg  shadow-[0_0_6px_0_rgba(0,0,0,0.15)] flex-wrap">
				<div className="w-4 h-4 mr-3 rounded-full" style={{ background: car.color }}>
					&nbsp;
				</div>
				<div className="flex flex-col">
					<div className="flex items-baseline">
						<h2 className="text-primary font-semibold text-base leading-tight mr-2">{car.name}</h2>
						<div
							className={
								'italic text-xs leading-tight ' +
								(isConnected(car) ? 'text-green-600' : 'text-neutral-500')
							}>
							{isConnected(car) ? 'Available' : 'Offline'}
						</div>
					</div>
					<div className="flex flex-col w-full mt-1">
						<span className="text-xs leading-tight">{car.vin}</span>
					</div>
				</div>
			</section>
		</div>
	);
}
