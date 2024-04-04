import React from 'react';
import { ReactComponent as RacingCar } from 'assets/racing_car.svg';
import { CarState } from 'state/car/carSlice';

export default function CarDetail(props: {
	car: CarState;
	controlledCarVin: string;
	setControlledCarVin: (vin: string) => void;
}) {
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
				{props.controlledCarVin === car.vin && isConnected(car) && (
					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="24"
						height="24"
						fill="currentColor"
						className="bi bi-controller ml-1.5 text-stone-800"
						viewBox="0 0 16 16">
						<path d="M11.5 6.027a.5.5 0 1 1-1 0 .5.5 0 0 1 1 0zm-1.5 1.5a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1zm2.5-.5a.5.5 0 1 1-1 0 .5.5 0 0 1 1 0zm-1.5 1.5a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1zm-6.5-3h1v1h1v1h-1v1h-1v-1h-1v-1h1v-1z" />
						<path d="M3.051 3.26a.5.5 0 0 1 .354-.613l1.932-.518a.5.5 0 0 1 .62.39c.655-.079 1.35-.117 2.043-.117.72 0 1.443.041 2.12.126a.5.5 0 0 1 .622-.399l1.932.518a.5.5 0 0 1 .306.729c.14.09.266.19.373.297.408.408.78 1.05 1.095 1.772.32.733.599 1.591.805 2.466.206.875.34 1.78.364 2.606.024.816-.059 1.602-.328 2.21a1.42 1.42 0 0 1-1.445.83c-.636-.067-1.115-.394-1.513-.773-.245-.232-.496-.526-.739-.808-.126-.148-.25-.292-.368-.423-.728-.804-1.597-1.527-3.224-1.527-1.627 0-2.496.723-3.224 1.527-.119.131-.242.275-.368.423-.243.282-.494.575-.739.808-.398.38-.877.706-1.513.773a1.42 1.42 0 0 1-1.445-.83c-.27-.608-.352-1.395-.329-2.21.024-.826.16-1.73.365-2.606.206-.875.486-1.733.805-2.466.315-.722.687-1.364 1.094-1.772a2.34 2.34 0 0 1 .433-.335.504.504 0 0 1-.028-.079zm2.036.412c-.877.185-1.469.443-1.733.708-.276.276-.587.783-.885 1.465a13.748 13.748 0 0 0-.748 2.295 12.351 12.351 0 0 0-.339 2.406c-.022.755.062 1.368.243 1.776a.42.42 0 0 0 .426.24c.327-.034.61-.199.929-.502.212-.202.4-.423.615-.674.133-.156.276-.323.44-.504C4.861 9.969 5.978 9.027 8 9.027s3.139.942 3.965 1.855c.164.181.307.348.44.504.214.251.403.472.615.674.318.303.601.468.929.503a.42.42 0 0 0 .426-.241c.18-.408.265-1.02.243-1.776a12.354 12.354 0 0 0-.339-2.406 13.753 13.753 0 0 0-.748-2.295c-.298-.682-.61-1.19-.885-1.465-.264-.265-.856-.523-1.733-.708-.85-.179-1.877-.27-2.913-.27-1.036 0-2.063.091-2.913.27z" />
					</svg>
				)}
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
					<RacingCar
						fill={car.color}
						width="128"
						height="128"
						opacity={!isConnected(car) ? '0.2' : '1'}
					/>
					{!isConnected(car) ? (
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
				{props.controlledCarVin === car.vin && isConnected(car) ? (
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
						disabled={!isConnected(car)}>
						Take control
					</button>
				)}
			</div>
		</div>
	);
}
