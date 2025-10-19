import React, { useState } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState } from 'state/store';
import 'leaflet/dist/leaflet.css';
import CarDetail from 'components/CarDetail';
import MapView from 'components/MapView';
import CarSidePanel from 'components/CarSidePanel';
import SessionData from 'components/SessionData';
import { SessionViewMode } from 'state/sessionSlice';
import { useSetViewMode } from 'sockets/sessions';
import { useUpdateCar } from '../sockets/cars';
import { ReactComponent as ChevronDoubleRightIcon } from 'assets/icons/chevron_double_right.svg';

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
				{session.ended_at && <span className="text-sm text-gray-500 ml-2">(Ended)</span>}
				{viewMode === 'session-data' && (
					<button
						className="text-stone-800 absolute top-0 right-2 justify-end h-8"
						onClick={() => changeViewMode('map')}>
						<ChevronDoubleRightIcon />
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
						<ChevronDoubleRightIcon />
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
