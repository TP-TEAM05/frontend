import React, { useEffect, useState } from 'react';
import PlusButton from 'components/PlusButton/PlusButton';
import ControllerConfig from 'components/Configuration/ControllerConfig/ControllerConfig';
import Input from 'components/forms/Input/Input';
import Modal from 'components/Modal/Modal';
import { SubmitHandler, useForm } from 'react-hook-form';
import { useCreateController, useListController } from 'sockets/controllers';
import { useSelector } from 'react-redux';
import { RootState } from 'state/store';
import Select from 'components/forms/Select/Select';
import FirmwareSelect from 'components/forms/FirmwareSelect/FirmwareSelect';

export default function Controllers(props: { carVin?: string | null }) {
	const listController = useListController();
	useEffect(function () {
		listController(props.carVin ?? null);
	}, []);

	const controllers = useSelector((state: RootState) => state.controllers.controllers);
	const cars = useSelector((state: RootState) => state.cars.cars);
	const carOptions: { optionValue: string; optionLabel: string }[] = cars.map((car) => ({
		optionValue: car.vin,
		optionLabel: car.name
	}));

	const [modalOpen, setModalOpen] = useState(false);
	const createController = useCreateController();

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
		console.log(data.firmwareId, typeof data.firmwareId);
		const ret = createController({
			name: data.name,
			type: data.type,
			description: data.description,
			firmwareId: parseInt(data.firmwareId),
			firmware_version: data.firmware_version,
			firmware_description: data.firmware_description,
			vin: props.carVin ?? data.vin
		});
		if (ret === undefined) setModalOpen(false);

		return ret;
	};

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
				{controllers?.length === 0 && <p className="text-center py-8">No controllers available</p>}
				{controllers?.map((controller) => (
					<ControllerConfig key={controller.id} controller={controller} />
				))}
			</div>

			<Modal modalOpen={modalOpen} setModalOpen={setModalOpen} title="New Controller">
				<form onSubmit={handleSubmit(onSubmit)}>
					<Input<Inputs>
						name="name"
						label="Name"
						required={true}
						minLength={3}
						register={register}
						error={errors.name}
					/>
					<Input<Inputs>
						name="type"
						label="Type"
						required={true}
						minLength={3}
						register={register}
						error={errors.type}
					/>
					<Input<Inputs>
						name="description"
						label="Description"
						register={register}
						error={errors.description}
					/>
					<FirmwareSelect<Inputs>
						name="firmwareId"
						label="Firmware"
						required={true}
						register={register}
						error={errors.firmwareId}
					/>
					{!props.carVin && (
						<Select<Inputs>
							name="vin"
							label="Car"
							options={carOptions}
							register={register}
							error={errors.vin}
						/>
					)}
					<div className="flex justify-end pt-12">
						<button type="submit" className="w-36 button primary-button">
							Save
						</button>
					</div>
				</form>
			</Modal>
		</div>
	);
}
