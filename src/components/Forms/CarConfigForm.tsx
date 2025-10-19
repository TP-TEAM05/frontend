import React from 'react';
import Input from 'components/Forms/FormComponents/Input';
import { SubmitHandler, useForm } from 'react-hook-form';
import Modal from 'components/Modal';
import { CarState } from 'state/carSlice';
import { useCreateCar, useUpdateCar } from 'sockets/cars';

export default function CarConfigForm(props: {
	car?: CarState;
	modalOpen: boolean;
	setModalOpen: (modalOpen: boolean) => void;
}) {
	type Inputs = {
		name: string;
		vin: string;
		color: string;
	};

	const {
		register,
		handleSubmit,
		// watch,
		formState: { errors }
	} = useForm<Inputs>();

	const updateCar = useUpdateCar();
	const createCar = useCreateCar();

	const onSubmit: SubmitHandler<Inputs> = (data) => {
		const submitData = {
			name: data.name,
			vin: props.car ? props.car.vin : data.vin,
			color: data.color,
			// TODO: Temporary solution, should be changed to a checkbox
			is_controlled_by_user: true
		};
		let ret;

		if (props.car !== undefined) {
			ret = updateCar(submitData);
		} else ret = createCar(submitData);

		if (ret === undefined) props.setModalOpen(false);

		return ret;
	};

	return (
		<Modal
			modalOpen={props.modalOpen}
			setModalOpen={props.setModalOpen}
			title={props.car ? 'Edit Car' : 'New Car'}>
			<form onSubmit={handleSubmit(onSubmit)}>
				<Input<Inputs>
					name="name"
					label="Name"
					required={true}
					minLength={3}
					defaultValue={props.car ? props.car.name : undefined}
					register={register}
					error={errors.name}
				/>
				{!props.car && (
					<Input<Inputs>
						name="vin"
						label="VIN"
						required={true}
						minLength={17}
						maxLength={17}
						register={register}
						error={errors.name}
					/>
				)}
				<Input<Inputs>
					type="color"
					name="color"
					label="Color"
					defaultValue={props.car ? props.car.color : undefined}
					register={register}
					error={errors.color}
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
