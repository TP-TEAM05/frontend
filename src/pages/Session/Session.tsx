import React, { useState } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState } from 'state/store';
import 'leaflet/dist/leaflet.css';
import CarDetail from 'components/CarDetail/CarDetail';
import MapView from 'components/MapView/MapView';
import CarSidePanel from 'components/CarSidePanel/CarSidePanel';
import SessionData from 'components/SessionData/SessionData';
import { SessionViewMode } from 'state/session/sessionSlice';
import { useSetViewMode } from 'sockets/sessions';
import { useUpdateCar } from '../../sockets/cars';

export default function Session() {
	const { id } = useParams();
	const updateCar = useUpdateCar();

	const controlledCarVin = useSelector(
		(state: RootState) => state.cars.cars.find((car) => car.is_controlled_by_user)?.vin ?? ''
	);

	const [detailedCarVin, setDetailedCarVin] = useState<string | null>(null);

	const session = useSelector((state: RootState) => {
		return state.sessions.sessions.find((session) => session.id?.toString() === id);
	});

	const updateControlledCar = (vin: string) => {
		if (controlledCarVin !== '') {
			const controlledCar = { ...session!.cars.find((car) => car.vin === controlledCarVin)! };
			controlledCar.is_controlled_by_user = false;
			controlledCar.session_id = session!.id;

			updateCar(controlledCar);
		}

		if (vin !== '') {
			const newControlledCar = { ...session!.cars.find((car) => car.vin === vin)! };
			newControlledCar.is_controlled_by_user = true;
			newControlledCar.session_id = session!.id;
			updateCar(newControlledCar);
		}
	};

	const viewMode = useSelector((state: RootState) => {
		return state.sessions.openedView;
	});

	if (session === undefined) {
		return <Navigate to="/" />;
	}

	const setViewMode = useSetViewMode();

	function changeViewMode(viewMode: SessionViewMode) {
		setViewMode(viewMode);
	}

	return (
		<div className="new-session max-w-screen">
			<div className="flex justify-center py-1 border-b border-b-neutral-300 relative">
				<h1 className="text-center text-stone-800">{session.name}</h1>
				{viewMode === 'session-data' && (
					<button
						className="text-stone-800 absolute top-0 right-2 justify-end h-8"
						onClick={() => changeViewMode('map')}>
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
				)}
			</div>

			{viewMode === 'map' && (
				<div className="flex">
					<MapView
						session={session}
						setDetailedCarVin={setDetailedCarVin}
						detailedCarVin={detailedCarVin}
					/>
					<CarSidePanel
						session={session}
						detailedCar={session.cars.find((car) => car.vin === detailedCarVin) || null}
						setDetailedCarVin={setDetailedCarVin}
						controlledCarVin={controlledCarVin}
						setControlledCarVin={updateControlledCar}
					/>
				</div>
			)}
			{viewMode === 'all-cars' && (
				<div className="flex justify-center relative">
					<button
						className="text-stone-800 absolute top-2 right-2"
						onClick={() => changeViewMode('map')}>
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
					{session.cars.map((car, i) => (
						<div
							key={car.vin}
							className={
								'w-80 flex-grow-0 flex-shrink-0 flex-auto p-4 border-l border-l-neutral-300 ' +
								(i === session.cars?.length - 1 ? 'border-r border-r-neutral-300' : '')
							}>
							<CarDetail
								car={car}
								controlledCarVin={controlledCarVin}
								setControlledCarVin={updateControlledCar}
							/>
						</div>
					))}
				</div>
			)}
			{viewMode === 'session-data' && <SessionData />}
		</div>
	);
}
