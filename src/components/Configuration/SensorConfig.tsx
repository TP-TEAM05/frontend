import React, { useState } from 'react';
import { SensorState } from 'state/sensorSlice';
import { ReactComponent as EditIcon } from 'assets/icons/edit.svg';
import { ReactComponent as TrashIcon } from 'assets/icons/trash.svg';
import { useDeleteSensor } from 'sockets/sensors';
import Modal from 'components/Modal';
import SensorConfigForm from 'components/Forms/SensorConfigForm';

export default function SensorConfig(props: { sensor: SensorState }) {
	const sensor = props.sensor;

	const [deleteModalOpen, setDeleteModalOpen] = useState(false);
	const [editModalOpen, setEditModalOpen] = useState(false);

	const deleteSensor = useDeleteSensor();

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
					<h3 className="text-primary font-semibold text-base leading-tight">{sensor.name}</h3>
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

			<SensorConfigForm
				sensor={props.sensor}
				modalOpen={editModalOpen}
				setModalOpen={setEditModalOpen}
				controller_id={props.sensor.controller_id}
			/>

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
