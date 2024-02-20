import { useMemo } from 'react';
import { useGetSessionNamespace } from './sessions';
import { useGetCarNamespace } from './cars';
import { useGetControllerNamespace } from './controllers';
import { useGetSensorNamespace } from './sensors';

export const useNamespacesMapping = () => {
	const session = useGetSessionNamespace();
	const car = useGetCarNamespace();
	const controller = useGetControllerNamespace();
	const sensor = useGetSensorNamespace();
	return useMemo(
		() => ({
			session: session,
			car: car,
			controller: controller,
			sensor: sensor
		}),
		[car, session]
	);
};
