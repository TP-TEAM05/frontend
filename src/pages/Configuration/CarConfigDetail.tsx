import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { RootState } from 'state/store';
import { useSelector } from 'react-redux';
import { ReactComponent as EditIcon } from 'assets/icons/edit.svg';
import { ReactComponent as TrashIcon } from 'assets/icons/trash.svg';
import Modal from 'components/Modal';
import BackButton from 'components/BackButton';
import Controllers from 'pages/Configuration/Controllers';
import CarConfigForm from 'components/Forms/CarConfigForm';
import { useDeleteCar, useGetCar } from 'sockets/cars';
import Spinner from 'components/Spinner';

export default function CarConfigDetail() {
	const { vin } = useParams();

	const socketOpen = useSelector((state: RootState) => state.socketOpen.open);

	const getCar = useGetCar();
	useEffect(
		function () {
			getCar(vin!);
		},
		[socketOpen]
	);

	const car = useSelector((state: RootState) => state.cars.cars).find((c) => c.vin === vin);

	const loading = useSelector((state: RootState) => state.cars.loading);

	const [deleteModalOpen, setDeleteModalOpen] = useState(false);
	const [editModalOpen, setEditModalOpen] = useState(false);

	const deleteCar = useDeleteCar();

	const navigate = useNavigate();

	const onDelete = () => {
		const ret = car !== undefined ? deleteCar(car) : null;
		if (ret === undefined) {
			setDeleteModalOpen(false);
			navigate('/configuration/cars');
		}

		return ret;
	};

	if (car === undefined && !loading) {
		return <div>Car not found</div>;
	}
	return (
		<>
			{car === undefined && loading && <Spinner />}
			{car !== undefined && !loading && (
				<div className="CarConfigDetail max-w-xl px-2 mx-auto mb-16">
					<div className="flex justify-between items-center columns-12 mt-16 bg-primary p-4 rounded-lg">
						<div className="flex items-center">
							<div className="pr-6">
								<BackButton backTo="/configuration/cars" />
							</div>
							<div
								className="w-4 h-4 mr-4 rounded-full border-white border-2"
								style={{ background: car.color }}>
								&nbsp;
							</div>
							<div>
								<h1 className="text-white text-2xl font-semibold text-left">{car.name}</h1>
								<div className="text-stone-200">{car.vin}</div>
							</div>
						</div>
						<div className="flex justify-end items-end">
							<button
								type="button"
								className="mr-2 cursor-pointer text-white"
								onClick={() => setEditModalOpen(true)}>
								<EditIcon />
							</button>
							<button
								type="button"
								className="cursor-pointer text-red-400"
								onClick={() => setDeleteModalOpen(true)}>
								<TrashIcon />
							</button>
						</div>
					</div>

					<Controllers carVin={car?.vin} />

					<CarConfigForm
						modalOpen={editModalOpen}
						setModalOpen={setEditModalOpen}
						car={car}></CarConfigForm>

					<Modal modalOpen={deleteModalOpen} setModalOpen={setDeleteModalOpen} title="Delete Car">
						<p>Are you sure you want to delete {car.name}?</p>
						<div className="flex flex-row-reverse pt-6">
							<button
								type="button"
								className="w-36 button danger-button"
								onClick={() => onDelete()}>
								Delete
							</button>
							<button
								type="button"
								className="w-36 mr-4 button secondary-button"
								onClick={() => setDeleteModalOpen(false)}>
								Cancel
							</button>
						</div>
					</Modal>
				</div>
			)}
		</>
	);
}
