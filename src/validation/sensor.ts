import { z } from 'zod';
import { SensorState } from 'state/sensor/sensorSlice';
import { convertObjAttributes } from './utils';
import { useCallback, useMemo } from 'react';

export const useSensorSchema = () =>
	useMemo(
		() =>
			z.object({
				id: z.number().default(0),
				name: z
					.string()
					.min(3, 'Name must be at least 3 characters long.')
					.max(255, 'Name must be less than 255 characters long.'),
				sensor_type: z.enum([
					'FRONT_LIDAR',
					'FRONT_ULTRASONIC',
					'REAR_ULTASONIC',
					'WHEEL_SPEED',
					'GPS_LOCATION',
					'GPS_SPEED',
					'GPS_DIRECTION',
					'MAGNETOMETER_DIRECTION'
				]),
				controller_id: z.number().nonnegative(),
				created_at: z
					.string()
					.datetime()
					.default(() => new Date().toISOString())
			}),
		[]
	);

export const useValidateSensor = () => {
	const schema = useSensorSchema();
	return useCallback(
		(sensor: Partial<SensorState>) => {
			return schema.parse(convertObjAttributes(sensor));
		},
		[schema]
	);
};

export const useValidateSensors = () => {
	const schema = useSensorSchema();
	return useCallback(
		(sensors: Partial<SensorState>[]) => {
			return sensors.map((sensor) => schema.parse(convertObjAttributes(sensor)));
		},
		[schema]
	);
};
