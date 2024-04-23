import React from 'react';
import { SessionState } from 'state/session/sessionSlice';
import CarDetail from 'components/CarDetail/CarDetail';
import SessionCar from 'components/SessionCar/SessionCar';
import { CarState } from 'state/car/carSlice';
import { useEndSession, useStartSession } from 'sockets/sessions';

export default function CarSidePanel(props: {
	session: SessionState;
	detailedCar: CarState | null;
	setDetailedCarVin: React.Dispatch<React.SetStateAction<string | null>>;
	controlledCarVin: string;
	setControlledCarVin: (vin: string) => void;
}) {
	const session = props.session;
	const startSession = useStartSession();
	const endSession = useEndSession();

	function onStartSession() {
		startSession(session.id);
	}

	function onEndSession() {
		endSession(session.id);
	}

	return (
		<div className="w-80 relative flex-grow-0 flex-shrink-0 flex-auto p-4 border-l border-l-neutral-300">
			{props.detailedCar === null ? (
				<>
					<div>
						{session.cars.map((car) => (
							<div
								key={car.vin}
								className="cursor-pointer"
								onClick={() => props.setDetailedCarVin(car.vin)}>
								<SessionCar car={car} controlledCarVin={props.controlledCarVin} />
							</div>
						))}
					</div>
					{session.started_at === null ? (
						<button
							className="button primary-button absolute bottom-16 w-48 -translate-x-1/2 left-1/2"
							onClick={onStartSession}>
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="24"
								height="24"
								fill="currentColor"
								className="bi bi-play-fill mr-1"
								viewBox="0 0 16 16">
								<path d="m11.596 8.697-6.363 3.692c-.54.313-1.233-.066-1.233-.697V4.308c0-.63.692-1.01 1.233-.696l6.363 3.692a.802.802 0 0 1 0 1.393z" />
							</svg>
							Start session
						</button>
					) : null}
					{session.ended_at === null && session.started_at !== null ? (
						<button
							className="button danger-button absolute bottom-16 w-48 -translate-x-1/2 left-1/2"
							onClick={onEndSession}>
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="16"
								height="16"
								fill="currentColor"
								className="bi bi-stop-fill mr-1"
								viewBox="0 0 16 16">
								<path d="M5 3.5h6A1.5 1.5 0 0 1 12.5 5v6a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 11V5A1.5 1.5 0 0 1 5 3.5" />
							</svg>
							End session
						</button>
					) : (
						<div className="absolute bottom-8 w-72 text-center">Session ended</div>
					)}
				</>
			) : (
				<>
					<button
						className="text-stone-800 absolute top-2 right-2"
						onClick={() => props.setDetailedCarVin(null)}>
						<svg
							xmlns="http://www.w3.org/2000/svg"
							width="16"
							height="16"
							fill="currentColor"
							className="bi bi-chevron-double-right"
							viewBox="0 0 16 16">
							<path
								fillRule="evenodd"
								d="M3.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L9.293 8 3.646 2.354a.5.5 0 0 1 0-.708z"
							/>
							<path
								fillRule="evenodd"
								d="M7.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L13.293 8 7.646 2.354a.5.5 0 0 1 0-.708z"
							/>
						</svg>
					</button>
					<CarDetail
						car={props.detailedCar}
						controlledCarVin={props.controlledCarVin}
						setControlledCarVin={props.setControlledCarVin}
					/>
				</>
			)}
		</div>
	);
}
