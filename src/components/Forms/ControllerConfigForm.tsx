import React from 'react';
import Input from 'components/Forms/FormComponents/Input';
import FirmwareSelect from 'components/Forms/FirmwareSelect';
import Select from 'components/Forms/FormComponents/Select';
import { SubmitHandler, useForm } from 'react-hook-form';
import Modal from 'components/Modal';
import { ControllerState } from 'state/controllerSlice';
import { useCreateController, useUpdateController } from 'sockets/controllers';
import { useSelector } from 'react-redux';
import { RootState } from 'state/store';

export default function ControllerConfigForm(props: {
	carVin?: string;
	controller?: ControllerState;
	modalOpen: boolean;
	setModalOpen: (modalOpen: boolean) => void;
}) {
	const cars = useSelector((state: RootState) => state.cars.cars);
	const carOptions: { optionValue: string; optionLabel: string }[] = cars.map((car) => ({
		optionValue: car.vin,
		optionLabel: car.name
	}));

	type Inputs = {
		name: string;
		type: string;
		description: string;
		firmware_id: string;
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

	const updateController = useUpdateController();
	const createController = useCreateController();

	const onSubmit: SubmitHandler<Inputs> = (data) => {
		const submitData = {
			id: props.controller?.id,
			name: data.name,
			type: data.type,
			description: data.description,
			firmware_id: data.firmware_id ? parseInt(data.firmware_id) : null,
			firmware_version: data.firmware_version,
			firmware_description: data.firmware_description,
			vin: props.carVin ?? data.vin
		};

		let ret;

		if (props.controller !== undefined) {
			ret = updateController(submitData);
		} else ret = createController(submitData);

		if (ret === undefined) props.setModalOpen(false);

		return ret;
	};

	return (
		<Modal
			modalOpen={props.modalOpen}
			setModalOpen={props.setModalOpen}
			title={props.controller ? 'Edit Controller' : 'New Controller'}>
			<form onSubmit={handleSubmit(onSubmit)}>
				<Input<Inputs>
					name="name"
					label="Name"
					required={true}
					minLength={3}
					register={register}
					defaultValue={props.controller?.name}
					error={errors.name}
				/>
				<Input<Inputs>
					name="type"
					label="Type"
					required={true}
					minLength={3}
					register={register}
					defaultValue={props.controller?.type}
					error={errors.type}
				/>
				<Input<Inputs>
					type="description"
					name="description"
					label="Description"
					register={register}
					defaultValue={props.controller?.description}
					error={errors.description}
				/>
				<FirmwareSelect<Inputs>
					name="firmware_id"
					label="Firmware"
					required={true}
					defaultValue={props.controller?.firmware_id}
					register={register}
					error={errors.firmware_id}
				/>
				{!props.carVin && (
					<Select<Inputs>
						name="vin"
						label="Car"
						options={carOptions}
						defaultValue={props.controller?.vin !== null ? props.controller?.vin : undefined}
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
	);
}
