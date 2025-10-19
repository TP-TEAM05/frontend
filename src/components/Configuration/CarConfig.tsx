import React from 'react';
import { CarState } from 'state/carSlice';
import { Link } from 'react-router-dom';

export default function CarConfig(props: { car: CarState }) {
	const car = props.car;

	if (car === undefined) {
		return <div />;
	}

	return (
		<>
			<div className="CarConfig">
				<Link to={'/car/' + car.vin}>
					<section
						key={car.vin}
						className="flex justify-between p-4 bg-white columns-12 mb-4 rounded-lg  shadow-[0_0_6px_0_rgba(0,0,0,0.15)] flex-wrap">
						<div className="flex items-center">
							<div className="w-4 h-4 mr-3 rounded-full" style={{ background: car.color }}>
								&nbsp;
							</div>
							<h2 className="text-primary font-semibold text-base leading-tight">{car.name}</h2>
						</div>
						<div className="flex justify-end items-center">
							<span className="leading-tight">{car.vin}</span>
						</div>
					</section>
				</Link>
			</div>
		</>
	);
}
