import React, { useEffect, useState } from 'react';
import PlusButton from 'components/PlusButton/PlusButton';
import { useSelector } from 'react-redux';
import { RootState } from 'state/store';
import SensorConfig from 'components/Configuration/SensorConfig/SensorConfig';
import SensorConfigForm from 'components/forms/SensorConfigForm/SensorConfigForm';
import { useListSensor } from 'sockets/sensors';

export default function Sensors(props: { controllerId: number }) {
	const socketOpen = useSelector((state: RootState) => state.socketOpen.open);

	const listSensor = useListSensor();
	useEffect(
		function () {
			listSensor(props.controllerId);
		},
		[socketOpen]
	);

	const sensors = useSelector((state: RootState) => state.sensors.sensors);
	const [modalOpen, setModalOpen] = useState(false);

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

			<SensorConfigForm
				modalOpen={modalOpen}
				setModalOpen={setModalOpen}
				controller_id={props.controllerId}
			/>
		</div>
	);
}
