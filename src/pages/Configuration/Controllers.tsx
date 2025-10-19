import React, { useEffect, useState } from 'react';
import PlusButton from 'components/PlusButton';
import ControllerConfig from 'components/Configuration/ControllerConfig';
import { useListController } from 'sockets/controllers';
import { useSelector } from 'react-redux';
import { RootState } from 'state/store';
import ControllerConfigForm from 'components/Forms/ControllerConfigForm';
import Spinner from 'components/Spinner';
import { createSelector } from '@reduxjs/toolkit';
import { ControllerState } from 'state/controllerSlice';
import { Link } from 'react-router-dom';

export default function Controllers(props: { carVin?: string | null }) {
	const socketOpen = useSelector((state: RootState) => state.socketOpen.open);

	const listController = useListController();
	useEffect(
		function () {
			listController(props.carVin ?? null);
		},
		[socketOpen]
	);

	const filteredControllersSelector = createSelector(
		(state: RootState) => state.controllers.controllers,
		(_: RootState, carVin: string | null) => carVin,
		(controllers: ControllerState[], carVin: string | null) => {
			if (carVin === null) return controllers;
			return controllers.filter((c: ControllerState) => c.vin === carVin);
		}
	);

	const controllers = useSelector((state: RootState) =>
		filteredControllersSelector(state, props.carVin ?? null)
	);

	const loading = useSelector((state: RootState) => state.controllers.loading);
	const [modalOpen, setModalOpen] = useState(false);

	return (
		<div className="configuration-controllers max-w-xl mx-auto">
			<div className="flex justify-between items-center pt-8 pb-6">
				<h2 className="text-primary text-xl font-semibold">Controllers</h2>
				<div className="flex justify-end">
					<PlusButton
						action={() => {
							setModalOpen(true);
						}}
					/>
				</div>
			</div>
			<div>
				{controllers?.length === 0 && !loading && (
					<p className="text-center py-8">No controllers available</p>
				)}
				{controllers?.length === 0 && loading && <Spinner />}
				{props.carVin &&
					controllers?.map((controller) => (
						<ControllerConfig key={controller.id} controller={controller} inCarDetail={true} />
					))}
				{!props.carVin &&
					controllers?.map((controller) => (
						<Link key={controller.id} to={'/controller/' + controller.id}>
							<ControllerConfig key={controller.id} controller={controller} inCarDetail={false} />
						</Link>
					))}
			</div>

			<ControllerConfigForm
				modalOpen={modalOpen}
				setModalOpen={setModalOpen}
				carVin={props.carVin ?? undefined}></ControllerConfigForm>
		</div>
	);
}
