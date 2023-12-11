import React from 'react';

export default function ControllerConfig(props: { controller: unknown }) {
	const controller = props.controller;

	if (controller === undefined) {
		return <div />;
	}

	return (
		<div className="ControllerConfig">
			<section
				// key={controller.id}
				className="flex justify-between p-4 bg-white columns-12 mb-4 rounded-lg  shadow-[0_0_6px_0_rgba(0,0,0,0.15)] flex-wrap"></section>
		</div>
	);
}
