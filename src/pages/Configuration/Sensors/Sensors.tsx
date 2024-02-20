import React, { useState } from 'react';
import PlusButton from 'components/PlusButton/PlusButton';
import Input from 'components/forms/Input/Input';
import Modal from 'components/Modal/Modal';
import { SubmitHandler, useForm } from 'react-hook-form';
import { useSelector } from 'react-redux';
import { RootState } from 'state/store';
import { useCreateSensor } from 'sockets/sensors';
import SensorConfig from 'components/Configuration/SensorConfig/SensorConfig';

export default function Sensors(props: { controllerId: number | null }) {
	// TODO LSE display only sensors for the particular controller
	const sensors =
		props.controllerId === null ? useSelector((state: RootState) => state.sensors.sensors) : null;

	const [modalOpen, setModalOpen] = useState(false);
	const createSensor = useCreateSensor();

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
		const ret = createSensor({
			name: data.name,
			sensor_type: data.sensor_type
		});
		if (ret === undefined) setModalOpen(false);

		return ret;
	};

	return (
		<div className="configuration-sensors max-w-xl mx-auto">
			<div className="flex justify-between items-center pt-8 pb-6">
				<h2 className="text-primary text-xl font-semibold">Sensors</h2>
				<div className="flex justify-end">
					<PlusButton
						action={() => {
							setModalOpen(true);
						}}
					/>
				</div>
			</div>
			<div>
				{sensors?.length === 0 && <p className="text-center py-8">No sensors available</p>}
				{sensors?.map((sensor) => <SensorConfig key={sensor.id} sensor={sensor} />)}
			</div>

			<Modal modalOpen={modalOpen} setModalOpen={setModalOpen} title="New Sensor">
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
						name="sensor_type"
						label="Sensor Type"
						required={true}
						minLength={3}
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
		</div>
	);
}
