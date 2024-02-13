import React, { useState } from 'react';
import PlusButton from 'components/PlusButton/PlusButton';
import ControllerConfig from 'components/Configuration/ControllerConfig/ControllerConfig';
import Input from 'components/forms/Input/Input';
import Modal from 'components/Modal/Modal';
import { SubmitHandler, useForm } from 'react-hook-form';

export default function Controllers() {
	// const controllers TODO
	const [modalOpen, setModalOpen] = useState(false);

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

	return (
		<div className="configuration-controllers max-w-xl px-2 mx-auto">
			<h1 className="text-primary text-2xl font-semibold text-center pt-8 pb-6">Controllers</h1>
			<div className="flex justify-end mb-4">
				<PlusButton
					action={() => {
						setModalOpen(true);
					}}
				/>
			</div>
			<div>
				{/*{controllers?.length === 0 && <p className="text-center py-8">No controllers available</p>} TODO*/}
				<ControllerConfig controller={null} />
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
