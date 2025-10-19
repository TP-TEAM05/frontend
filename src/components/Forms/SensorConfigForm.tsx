import React, { useEffect } from 'react';
import Input from 'components/Forms/FormComponents/Input';
import Select from 'components/Forms/FormComponents/Select';
import Modal from 'components/Modal';
import { SensorState } from 'state/sensorSlice';
import { SubmitHandler, useForm } from 'react-hook-form';
import { useCreateSensor, useUpdateSensor } from 'sockets/sensors';
import { sensorTypeOptions as sensorTypes } from 'validation/sensor';

export default function SensorConfigForm(props: {
	sensor?: SensorState;
	controller_id: number;
	modalOpen: boolean;
	setModalOpen: (modalOpen: boolean) => void;
}) {
	type Inputs = {
		name: string;
		sensor_type: string;
	};

	const sensorTypeOptions: { optionValue: string; optionLabel: string }[] = sensorTypes.map(
		(sensorType) => ({
			optionValue: sensorType,
			optionLabel: sensorType
		})
	);

	const {
		register,
		handleSubmit,
		formState: { errors },
		watch,
		setValue
	} = useForm<Inputs>();

	const updateSensor = useUpdateSensor();
	const createSensor = useCreateSensor();

	// Watch for changes in the sensor_type field
	const sensorType = watch('sensor_type');
	const name = watch('name');

	// Update the name field when sensor_type changes and name is empty
	useEffect(() => {
		if (sensorType) {
			setValue('name', sensorType);
		}
	}, [sensorType, name, setValue]);

	const onSubmit: SubmitHandler<Inputs> = (data) => {
		const submitData = {
			id: props.sensor?.id,
			name: data.name,
			sensor_type: data.sensor_type,
			controller_id: props.controller_id
		};

		let ret;

		if (props.sensor !== undefined) {
			ret = updateSensor(submitData);
		} else ret = createSensor(submitData);

		if (ret === undefined) props.setModalOpen(false);

		return ret;
	};

	return (
		<Modal
			modalOpen={props.modalOpen}
			setModalOpen={props.setModalOpen}
			title={props.sensor ? 'Edit Sensor' : 'New Sensor'}>
			<form onSubmit={handleSubmit(onSubmit)}>
				<Input<Inputs>
					name="name"
					label="Name"
					required={true}
					minLength={3}
					register={register}
					defaultValue={props.sensor?.name}
					error={errors.name}
				/>
				<Select<Inputs>
					name="sensor_type"
					label="Sensor type"
					required={true}
					options={sensorTypeOptions}
					register={register}
					defaultValue={props.sensor?.sensor_type}
					error={errors.sensor_type}
				/>
				<div className="flex justify-end pt-12">
					<button type="submit" className="w-36 button primary-button">
						Save
					</button>
				</div>
			</form>
		</Modal>
	);
}
