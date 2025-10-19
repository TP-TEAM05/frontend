import React from 'react';
import { SessionState } from 'state/sessionSlice';
import CarDetail from 'components/CarDetail';
import SessionCar from 'components/SessionCar';
import { CarState } from 'state/carSlice';
import { useEndSession, useGetMeasurements, useStartSession } from 'sockets/sessions';
import { ReactComponent as PlayFillIcon } from 'assets/icons/play_fill.svg';
import { ReactComponent as StopFillIcon } from 'assets/icons/stop_fill.svg';
import { ReactComponent as ChevronDoubleRightIcon } from 'assets/icons/chevron_double_right.svg';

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
	const loadHistoricalData = useGetMeasurements();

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
								<SessionCar
									car={car}
									isControlledByUser={
										car.vehicleState?.is_controlled_by_user || props.controlledCarVin === car.vin
									}
								/>
							</div>
						))}
					</div>
					{session.started_at === null ? (
						<button
							className="button primary-button absolute bottom-16 w-48 -translate-x-1/2 left-1/2"
							onClick={onStartSession}>
							<PlayFillIcon />
							Start session
						</button>
					) : null}
					{session.ended_at === null && session.started_at !== null && (
						<button
							className="button danger-button absolute bottom-16 w-48 -translate-x-1/2 left-1/2"
							onClick={onEndSession}>
							<StopFillIcon />
							End session
						</button>
					)}
					{session.ended_at !== null && (
						<>
							<div className="absolute bottom-8 w-72 text-center">Session ended</div>
							<button
								className="button primary-button absolute bottom-16 w-72 -translate-x-1/2 left-1/2"
								onClick={() => {
									// Load historical data
									loadHistoricalData(session.id);
								}}>
								Load historical data
							</button>
						</>
					)}
				</>
			) : (
				<>
					<button
						className="text-stone-800 absolute top-2 right-2"
						onClick={() => props.setDetailedCarVin(null)}>
						<ChevronDoubleRightIcon />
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
