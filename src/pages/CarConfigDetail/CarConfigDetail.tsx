import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { RootState } from 'state/store';
import Input from 'components/forms/Input/Input';
import { useSelector } from 'react-redux';
import { ReactComponent as EditIcon } from 'assets/icons/edit.svg';
import { ReactComponent as TrashIcon } from 'assets/icons/trash.svg';
import Modal from 'components/Modal/Modal';
import { SubmitHandler, useForm } from 'react-hook-form';
import ControllerConfig from 'components/Configuration/ControllerConfig/ControllerConfig';
import PlusButton from 'components/PlusButton/PlusButton';
import BackButton from 'components/BackButton/BackButton';
import { useDeleteCar, useUpdateCar } from 'sockets/cars';

export default function CarConfigDetail() {
	const { vin } = useParams();
	const car = useSelector((state: RootState) => state.cars.cars).find((c) => c.vin === vin);

	const [deleteModalOpen, setDeleteModalOpen] = useState(false);
	const [editModalOpen, setEditModalOpen] = useState(false);

	const updateCar = useUpdateCar();
	const deleteCar = useDeleteCar();

	const navigate = useNavigate();

	type Inputs = {
		name: string;
		color: string;
	};

	const {
		register,
		handleSubmit,
		// watch,
		formState: { errors }
	} = useForm<Inputs>();
	const onSubmit: SubmitHandler<Inputs> = (data) => {
		const ret = updateCar({ name: data.name, color: data.color, vin: car?.vin });
		if (ret === undefined) setEditModalOpen(false);

		return ret;
	};

	const onDelete = () => {
		const ret = car !== undefined ? deleteCar(car) : null;
		if (ret === undefined) {
			setDeleteModalOpen(false);
			navigate('/configuration/cars');
		}

		return ret;
	};

	if (car === undefined) {
		return <div />;
	}
	return (
		<div className="CarConfigDetail max-w-xl px-2 mx-auto">
			<div className="flex justify-between items-center columns-12 mt-16 bg-primary p-4 rounded-lg">
				<div className="flex items-center">
					<div className="pr-6">
						<BackButton backTo="/configuration/cars" />
					</div>
					<div className="w-4 h-4 mr-4 rounded-full" style={{ background: car.color }}>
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

			<div className="flex justify-between items-center mt-16 mb-6">
				<h2 className="text-primary text-xl font-semibold text-left whitespace-nowrap w-64">
					Car Controllers
				</h2>
				<PlusButton action={() => console.log('new controller')} />
			</div>

			<div>
				<ControllerConfig controller={null} />
			</div>

			<Modal modalOpen={editModalOpen} setModalOpen={setEditModalOpen} title="Edit Car">
				<form onSubmit={handleSubmit(onSubmit)}>
					<Input<Inputs>
						name="name"
						label="Name"
						required={true}
						minLength={3}
						register={register}
						defaultValue={car?.name}
						error={errors.name}
					/>
					<Input<Inputs>
						type="color"
						name="color"
						label="Color"
						register={register}
						defaultValue={car?.color}
						error={errors.color}
					/>
					<div className="flex justify-end pt-12">
						<button type="submit" className="w-36 button primary-button">
							Save
						</button>
					</div>
				</form>
			</Modal>

			<Modal modalOpen={deleteModalOpen} setModalOpen={setDeleteModalOpen} title="Delete Car">
				<p>Are you sure you want to delete {car.name}?</p>
				<div className="flex flex-row-reverse pt-6">
					<button type="button" className="w-36 button danger-button" onClick={() => onDelete()}>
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
	);
}
