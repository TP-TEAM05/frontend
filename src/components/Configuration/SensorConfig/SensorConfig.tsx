import React from 'react';

export default function SensorConfig(props: { sensor: unknown }) {
	const sensor = props.sensor;

	if (sensor === undefined) {
		return <div />;
	}

	return (
		<div className="SensorConfig">
			<section
				// key={sensor.id}
				className="flex justify-between p-4 bg-white columns-12 mb-4 rounded-lg  shadow-[0_0_6px_0_rgba(0,0,0,0.15)] flex-wrap"></section>
		</div>
	);
}
