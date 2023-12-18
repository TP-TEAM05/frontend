import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { RootState } from 'state/store';
import Input from 'components/forms/Input/Input';
import { useSelector } from 'react-redux';
import { ReactComponent as EditIcon } from 'assets/icons/edit.svg';
import { ReactComponent as TrashIcon } from 'assets/icons/trash.svg';
import Modal from 'components/Modal/Modal';
import { useForm, SubmitHandler } from 'react-hook-form';

export default function CarConfigDetail() {
	const { vin } = useParams();

	const car = useSelector((state: RootState) => state.cars.cars).find((c) => c.vin === vin);
	const [deleteModalOpen, setDeleteModalOpen] = useState(false);
	const [editModalOpen, setEditModalOpen] = useState(false);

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
	const onSubmit: SubmitHandler<Inputs> = (data) => console.log('submit', data);

	if (car === undefined) {
		return <div />;
	}
	return (
		<div className="CarConfigDetail max-w-xl px-2 mx-auto">
			<div className="flex justify-between items-center columns-12 mt-16">
				<div className="flex items-center">
					<div className="w-4 h-4 mr-4 rounded-full" style={{ background: car.color }}>
						&nbsp;
					</div>
					<div>
						<h1 className="text-primary text-2xl font-semibold text-left">{car.name}</h1>
						<div>{car.vin}</div>
					</div>
				</div>
				<div className="flex justify-end items-end">
					<button
						type="button"
						className="mr-2 cursor-pointer"
						onClick={() => setEditModalOpen(true)}>
						<EditIcon />
					</button>
					<button type="button" className="cursor-pointer" onClick={() => setDeleteModalOpen(true)}>
						<TrashIcon />
					</button>
				</div>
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
					<button
						type="button"
						className="w-36 button danger-button"
						onClick={() => setDeleteModalOpen(false)}>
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
