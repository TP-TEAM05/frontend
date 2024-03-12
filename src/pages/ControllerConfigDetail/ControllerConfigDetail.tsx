import React, { useEffect, useState } from 'react';
import { ReactComponent as EditIcon } from 'assets/icons/edit.svg';
import { ReactComponent as TrashIcon } from 'assets/icons/trash.svg';
import Sensors from 'pages/Configuration/Sensors/Sensors';
import BackButton from 'components/BackButton/BackButton';
import { useNavigate, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState } from 'state/store';
import { useDeleteController, useGetController } from 'sockets/controllers';
import { useListSensor } from 'sockets/sensors';
import Modal from 'components/Modal/Modal';
import ControllerConfigForm from 'components/forms/ControllerConfigForm/ControllerConfigForm';
import Spinner from 'components/Spinner/Spinner';

export default function ControllerConfigDetail() {
	const { id } = useParams();
	const socketOpen = useSelector((state: RootState) => state.socketOpen.open);

	const getController = useGetController();
	useEffect(
		function () {
			getController(parseInt(id!));
		},
		[socketOpen]
	);

	const controller = useSelector((state: RootState) => state.controllers.controllers).find(
		(c) => c.id === parseInt(id!)
	);

	const listSensor = useListSensor();
	useEffect(
		function () {
			if (controller !== undefined) {
				listSensor(controller.id);
			}
		},
		[socketOpen, controller]
	);

	const loading = useSelector((state: RootState) => state.controllers.loading);

	const [deleteModalOpen, setDeleteModalOpen] = useState(false);
	const [editModalOpen, setEditModalOpen] = useState(false);

	const deleteController = useDeleteController();

	const navigate = useNavigate();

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
			{loading && <Spinner />}
			{!loading && (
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

					<ControllerConfigForm
						controller={controller}
						modalOpen={editModalOpen}
						setModalOpen={setEditModalOpen}
					/>

					<Modal
						modalOpen={deleteModalOpen}
						setModalOpen={setDeleteModalOpen}
						title="Delete Controller">
						<p>Are you sure you want to delete {controller.name}?</p>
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
