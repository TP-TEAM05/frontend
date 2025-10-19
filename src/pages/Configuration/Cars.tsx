import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from 'state/store';
import CarConfig from 'components/Configuration/CarConfig';
import PlusButton from 'components/PlusButton';
import CarConfigForm from 'components/Forms/CarConfigForm';
import { useListCar } from 'sockets/cars';
import Spinner from 'components/Spinner';

export default function Cars() {
	const socketOpen = useSelector((state: RootState) => state.socketOpen.open);

	const listCar = useListCar();
	useEffect(
		function () {
			listCar();
		},
		[socketOpen]
	);

	const loading = useSelector((state: RootState) => state.cars.loading);
	const cars = useSelector((state: RootState) => state.cars.cars);
	const [modalOpen, setModalOpen] = useState(false);

	return (
		<div className="configuration-cars max-w-xl mx-auto">
			<div className="flex justify-between items-center pt-8 pb-6">
				<h1 className="text-primary text-xl font-semibold">Cars</h1>
				<div className="flex justify-end">
					<PlusButton action={() => setModalOpen(true)} />
				</div>
			</div>
			<div>
				{cars?.length === 0 && !loading && <p className="text-center py-8">No cars available</p>}
				{cars?.length === 0 && loading && <Spinner />}
				{cars.map((car) => (
					<CarConfig key={car.vin} car={car} />
				))}
			</div>

			<CarConfigForm modalOpen={modalOpen} setModalOpen={setModalOpen}></CarConfigForm>
		</div>
	);
}
