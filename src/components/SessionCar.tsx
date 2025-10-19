import React, { useMemo } from 'react';
import { CarState } from 'state/carSlice';
import { ReactComponent as ControllerIcon } from 'assets/icons/controller.svg';

export default function SessionCar(props: { car: CarState; isControlledByUser: boolean }) {
	const { car, isControlledByUser } = props;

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
		<div className="SessionCar">
			<section
				key={car.vin}
				className="flex items-center p-4 bg-white columns-12 mb-4 rounded-lg  shadow-[0_0_6px_0_rgba(0,0,0,0.15)] flex-wrap">
				<div className="w-4 h-4 mr-3 rounded-full" style={{ background: car.color }}>
					&nbsp;
				</div>
				<div className="flex flex-col">
					<div className="flex items-center">
						<div className="flex items-baseline">
							<h2 className="text-primary font-semibold text-base leading-tight mr-2">
								{car.name}
							</h2>
							<div
								className={
									'italic text-xs leading-tight ' +
									(connected ? 'text-green-600' : 'text-neutral-500')
								}>
								{connected ? 'Available' : 'Offline'}
							</div>
						</div>
						{isControlledByUser && connected && <ControllerIcon />}
					</div>
					<div className="flex flex-col w-full mt-1">
						<span className="text-xs leading-tight">{car.vin}</span>
					</div>
				</div>
			</section>
		</div>
	);
}
