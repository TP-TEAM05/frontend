import React from 'react';
import { Link } from 'react-router-dom';
import { ControllerState } from 'state/controllerSlice';
import { useUpdateController } from 'sockets/controllers';
import { ReactComponent as ToolsIcon } from 'assets/icons/tools.svg';

export default function ControllerConfig(props: {
	controller: ControllerState;
	inCarDetail?: boolean;
}) {
	const controller = props.controller;

	const updateController = useUpdateController();

	const onUnmount = () => {
		return updateController({
			id: controller.id,
			name: controller.name,
			type: controller.type,
			description: controller.description,
			firmware_id: controller.firmware_id,
			firmware_version: controller.firmware_version,
			firmware_description: controller.firmware_description,
			vin: null
		});
	};

	if (controller === undefined) {
		return <div />;
	}

	return (
		<div className="ControllerConfig">
			<div
				key={controller.id}
				className="flex justify-between items-center p-4 bg-white columns-12 mb-4 rounded-lg  shadow-[0_0_6px_0_rgba(0,0,0,0.15)] flex-wrap">
				{props.inCarDetail && controller.vin && (
					<Link to={'/controller/' + controller.id}>
						<h3 className="text-primary font-semibold text-base leading-tight">
							{controller.name}
						</h3>
					</Link>
				)}
				{!props.inCarDetail && (
					<h3 className="text-primary font-semibold text-base leading-tight">{controller.name}</h3>
				)}

				{props.inCarDetail && controller.vin && (
					<button className="flex items-center text-primary" onClick={onUnmount}>
						<ToolsIcon />
						<span>Unmount</span>
					</button>
				)}
			</div>
		</div>
	);
}
