import React, { useEffect, useState } from 'react';
import Input from 'components/forms/Input/Input';
import { ReactComponent as EditIcon } from 'assets/icons/edit.svg';
import { ReactComponent as TrashIcon } from 'assets/icons/trash.svg';
import Modal from 'components/Modal/Modal';
import { SubmitHandler, useForm } from 'react-hook-form';
import Sensors from 'pages/Configuration/Sensors/Sensors';
import BackButton from 'components/BackButton/BackButton';
import { useNavigate, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState } from 'state/store';
import { useDeleteController, useUpdateController } from 'sockets/controllers';
import Select from 'components/forms/Select/Select';
import FirmwareSelect from 'components/forms/FirmwareSelect/FirmwareSelect';
import { useListSensor } from 'sockets/sensors';

export default function ControllerConfigDetail() {
	const { id } = useParams();
	const controller = useSelector((state: RootState) => state.controllers.controllers).find(
		(c) => c.id.toString() === id
	);

	const listSensor = useListSensor();
	useEffect(function () {
		listSensor(controller !== undefined ? controller.id : null);
	}, []);

	const cars = useSelector((state: RootState) => state.cars.cars);
	const carOptions: { optionValue: string; optionLabel: string }[] = cars.map((car) => ({
		optionValue: car.vin,
		optionLabel: car.name
	}));

	const [deleteModalOpen, setDeleteModalOpen] = useState(false);
	const [editModalOpen, setEditModalOpen] = useState(false);

	const updateController = useUpdateController();
	const deleteController = useDeleteController();

	const navigate = useNavigate();

	type Inputs = {
		name: string;
		type: string;
		description: string;
		firmwareId: string;
		firmware_version: string;
		firmware_description: string;
		vin: string;
	};

	const {
		register,
		handleSubmit,
		// watch,
		formState: { errors }
	} = useForm<Inputs>();

	const onSubmit: SubmitHandler<Inputs> = (data) => {
		const ret = updateController({
			name: data.name,
			type: data.type,
			description: data.description,
			firmwareId: parseInt(data.firmwareId),
			firmware_version: data.firmware_version,
			firmware_description: data.firmware_description,
			vin: data.vin
		});
		if (ret === undefined) setEditModalOpen(false);

		return ret;
	};

	const onDelete = () => {
		const ret = controller !== undefined ? deleteController(controller) : null;
		if (ret === undefined) {
			setDeleteModalOpen(false);
			navigate('/configuration/controllers');
		}

		return ret;
	};

	if (controller === undefined) {
		return <div />;
	}

	return (
		<>
			<div className="ControllerConfigDetail max-w-xl px-2 mx-auto mb-16">
				<div className="flex justify-between items-center columns-12 mt-16 bg-primary p-4 rounded-lg">
					<div className="flex items-center">
						<div className="pr-6">
							<BackButton backTo="/configuration/controllers" />
						</div>
						<div>
							<h1 className="text-white text-2xl font-semibold text-left">{controller.name}</h1>
							<div className="text-stone-200">{controller.type}</div>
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

				<Sensors controllerId={controller.id} />

				<Modal modalOpen={editModalOpen} setModalOpen={setEditModalOpen} title="Edit Controller">
					<form onSubmit={handleSubmit(onSubmit)}>
						<Input<Inputs>
							name="name"
							label="Name"
							required={true}
							minLength={3}
							register={register}
							defaultValue={controller.name}
							error={errors.name}
						/>
						<Input<Inputs>
							name="type"
							label="Type"
							required={true}
							minLength={3}
							register={register}
							defaultValue={controller.type}
							error={errors.type}
						/>
						<Input<Inputs>
							type="description"
							name="description"
							label="Description"
							register={register}
							defaultValue={controller.description}
							error={errors.description}
						/>
						<FirmwareSelect<Inputs>
							name="firmwareId"
							label="Firmware"
							required={true}
							defaultValue={controller.firmwareId}
							register={register}
							error={errors.firmwareId}
						/>
						<Select<Inputs>
							name="vin"
							label="Car"
							options={carOptions}
							defaultValue={controller.vin !== null ? controller.vin : undefined}
							register={register}
							error={errors.vin}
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
					<p>Are you sure you want to delete {controller.name}?</p>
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
		</>
	);
}
