import React, { useState } from 'react';
import Input from 'components/forms/Input/Input';
import { ReactComponent as EditIcon } from 'assets/icons/edit.svg';
import { ReactComponent as TrashIcon } from 'assets/icons/trash.svg';
import Modal from 'components/Modal/Modal';
import { SubmitHandler, useForm } from 'react-hook-form';
import PlusButton from 'components/PlusButton/PlusButton';
import BackButton from 'components/BackButton/BackButton';

export default function ControllerConfigDetail() {
	// const { id } = useParams();
	// const controller = useSelector();	TODO

	const [deleteModalOpen, setDeleteModalOpen] = useState(false);
	const [editModalOpen, setEditModalOpen] = useState(false);

	type Inputs = {
		name: string;
		type: string;
		description: string;
	};

	const {
		register,
		handleSubmit,
		// watch,
		formState: { errors }
	} = useForm<Inputs>();
	const onSubmit: SubmitHandler<Inputs> = (data) => console.log('submit', data);

	// if (controller === undefined) {
	// 	return <div />;
	// } TODO

	return (
		<div className="ControllerConfigDetail max-w-xl px-2 mx-auto">
			<div className="flex justify-between items-center columns-12 mt-16 bg-primary p-4 rounded-lg">
				<div className="flex items-center">
					<div className="pr-6">
						<BackButton backTo="/configuration/controllers" />
					</div>
					<div>
						{/*name TODO*/}
						<h1 className="text-white text-2xl font-semibold text-left">Controller 1</h1>
						{/*type TODO*/}
						<div className="text-stone-200">Raspberry Pi Pico</div>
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
					Controller Sensors
				</h2>
				<PlusButton action={() => console.log('new sensor')} />
			</div>

			{/*<div>*/}
			{/*	<SensorConfig sensor={null} />*/}
			{/*</div>*/}

			<Modal modalOpen={editModalOpen} setModalOpen={setEditModalOpen} title="Edit Controller">
				<form onSubmit={handleSubmit(onSubmit)}>
					<Input<Inputs>
						name="name"
						label="Name"
						required={true}
						minLength={3}
						register={register}
						// defaultValue={controller.name} TODO
						error={errors.name}
					/>
					<Input<Inputs>
						name="type"
						label="Type"
						required={true}
						minLength={3}
						register={register}
						// defaultValue={controller.name} TODO
						error={errors.type}
					/>
					<Input<Inputs>
						type="description"
						name="description"
						label="Description"
						register={register}
						// defaultValue={controller.description} TODO
						error={errors.description}
					/>
					<div className="flex justify-end pt-12">
						<button type="submit" className="w-36 button primary-button">
							Save
						</button>
					</div>
				</form>
			</Modal>

			<Modal
				modalOpen={deleteModalOpen}
				setModalOpen={setDeleteModalOpen}
				title="Delete Controller">
				{/*name TODO*/}
				<p>Are you sure you want to delete Controller 1?</p>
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
