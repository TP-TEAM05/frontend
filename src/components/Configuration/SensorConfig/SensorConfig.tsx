import React, { useState } from 'react';
import { SensorState } from 'state/sensor/sensorSlice';
import { ReactComponent as EditIcon } from 'assets/icons/edit.svg';
import { ReactComponent as TrashIcon } from 'assets/icons/trash.svg';
import { useDeleteSensor, useUpdateSensor } from 'sockets/sensors';
import { SubmitHandler, useForm } from 'react-hook-form';
import Modal from 'components/Modal/Modal';
import Input from 'components/forms/Input/Input';
import Select from 'components/forms/Select/Select';

export default function SensorConfig(props: {
	sensor: SensorState;
	sensorTypeOptions: { optionValue: string; optionLabel: string }[];
}) {
	const sensor = props.sensor;

	const [deleteModalOpen, setDeleteModalOpen] = useState(false);
	const [editModalOpen, setEditModalOpen] = useState(false);

	const updateSensor = useUpdateSensor();
	const deleteSensor = useDeleteSensor();

	type Inputs = {
		name: string;
		sensor_type: string;
	};

	const {
		register,
		handleSubmit,
		// watch,
		formState: { errors }
	} = useForm<Inputs>();

	const onSubmit: SubmitHandler<Inputs> = (data) => {
		const ret = updateSensor({
			id: sensor.id,
			name: data.name,
			sensor_type: data.sensor_type
		});
		if (ret === undefined) setEditModalOpen(false);

		return ret;
	};

	const onDelete = () => {
		const ret = sensor !== undefined ? deleteSensor(sensor) : null;
		if (ret === undefined) {
			setDeleteModalOpen(false);
		}

		return ret;
	};

	if (sensor === undefined) {
		return <div />;
	}

	return (
		<div className="SensorConfig">
			<div className="flex justify-between p-4 bg-white columns-12 mb-4 rounded-lg  shadow-[0_0_6px_0_rgba(0,0,0,0.15)]">
				<div>
					<h1 className="text-primary text-2xl font-semibold text-left">{sensor.name}</h1>
					<div className="text-stone-500">{sensor.sensor_type}</div>
				</div>
				<div className="flex justify-end items-end">
					<button
						type="button"
						className="mr-2 cursor-pointer text-primary"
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

			<Modal modalOpen={editModalOpen} setModalOpen={setEditModalOpen} title="Edit Controller">
				<form onSubmit={handleSubmit(onSubmit)}>
					<Input<Inputs>
						name="name"
						label="Name"
						required={true}
						minLength={3}
						register={register}
						defaultValue={sensor.name}
						error={errors.name}
					/>
					<Select<Inputs>
						name="sensor_type"
						label="Sensor type"
						required={true}
						options={props.sensorTypeOptions}
						register={register}
						error={errors.sensor_type}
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
				<p>Are you sure you want to delete {sensor.name}?</p>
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
