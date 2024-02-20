import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from 'state/store';
import CarConfig from 'components/Configuration/CarConfig/CarConfig';
import Input from 'components/forms/Input/Input';
import Modal from 'components/Modal/Modal';
import { SubmitHandler, useForm } from 'react-hook-form';
import PlusButton from 'components/PlusButton/PlusButton';
import { useCreateCar } from 'sockets/cars';

export default function Cars() {
	const cars = useSelector((state: RootState) => state.cars.cars);
	const [modalOpen, setModalOpen] = useState(false);
	const createCar = useCreateCar();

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
	const onSubmit: SubmitHandler<Inputs> = (data) => {
		const ret = createCar({ name: data.name, vin: data.vin, color: data.color });
		if (ret === undefined) setModalOpen(false);

		return ret;
	};

	return (
		<div className="configuration-cars max-w-xl mx-auto">
			<div className="flex justify-between items-center pt-8 pb-6">
				<h1 className="text-primary text-xl font-semibold">Cars</h1>
				<div className="flex justify-end">
					<PlusButton action={() => setModalOpen(true)} />
				</div>
			</div>
			<div>
				{cars?.length === 0 && <p className="text-center py-8">No cars available</p>}
				{cars.map((car) => (
					<CarConfig key={car.vin} car={car} />
				))}
			</div>

			<Modal modalOpen={modalOpen} setModalOpen={setModalOpen} title="Add Car">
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
						name="vin"
						label="VIN"
						required={true}
						minLength={17}
						maxLength={17}
						register={register}
						error={errors.name}
					/>
					<Input<Inputs>
						type="color"
						name="color"
						label="Color"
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
		</div>
	);
}
