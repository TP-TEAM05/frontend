import { useMemo } from 'react';
import { useGetSessionNamespace } from './sessions';
import { useGetCarNamespace } from './cars';
import { useGetControllerNamespace } from './controllers';
import { useGetSensorNamespace } from './sensors';
import { useGetFirmwareNamespace } from './firmwares';
import { useGetManualControlNamespace } from './manualControl';

export const useNamespacesMapping = () => {
	const session = useGetSessionNamespace();
	const car = useGetCarNamespace();
	const controller = useGetControllerNamespace();
	const sensor = useGetSensorNamespace();
	const firmware = useGetFirmwareNamespace();
	const manualControl = useGetManualControlNamespace();
	return useMemo(
		() => ({
			session: session,
			car: car,
			controller: controller,
			sensor: sensor,
			firmware: firmware,
			manual_control: manualControl
		}),
		[car, session, controller, sensor, firmware, manualControl]
	);
};
