import React from 'react';
import { Link } from 'react-router-dom';
import { ControllerState } from 'state/controller/controllerSlice';

export default function ControllerConfig(props: { controller: ControllerState }) {
	const controller = props.controller;

	if (controller === undefined) {
		return <div />;
	}

	return (
		<div className="ControllerConfig">
			<Link to={'/controller/' + controller.id}>
				<section
					key={controller.id}
					className="flex justify-between p-4 bg-white columns-12 mb-4 rounded-lg  shadow-[0_0_6px_0_rgba(0,0,0,0.15)] flex-wrap">
					<h3 className="text-primary font-semibold text-base leading-tight">{controller.name}</h3>
				</section>
			</Link>
		</div>
	);
}
