import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from 'state/store';
import CarConfig from 'components/Configuration/Car/CarConfig/CarConfig';

export default function Cars() {
	const cars = useSelector((state: RootState) => state.cars.cars);

	return (
		<div className="configuration-cars max-w-xl px-2 mx-auto">
			<h1 className="text-primary text-2xl font-semibold text-center pt-8 pb-6">Cars</h1>
			<div className="flex justify-end mb-4">
				<button
					type="button"
					className="primary-button p-0 aspect-square h-8 flex justify-center items-center">
					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="24"
						height="24"
						fill="currentColor"
						className="bi bi-plus-lg"
						viewBox="0 0 16 16">
						<path
							fillRule="evenodd"
							d="M8 2a.5.5 0 0 1 .5.5v5h5a.5.5 0 0 1 0 1h-5v5a.5.5 0 0 1-1 0v-5h-5a.5.5 0 0 1 0-1h5v-5A.5.5 0 0 1 8 2"
						/>
					</svg>
				</button>
			</div>
			<div>
				{cars?.length === 0 && <p className="text-center py-8">No cars available</p>}
				{cars.map((car) => (
					<CarConfig key={car.vin} car={car} />
				))}
			</div>
		</div>
	);
}
