import { z } from 'zod';
import { SensorState } from 'state/sensor/sensorSlice';
import { useCallback, useMemo } from 'react';

export const sensorTypeOptions = [
	'DISTANCE_LIDAR',
	'DISTANCE_ULTRASONIC',
	'GPS',
	'WHEEL_SPEED',
	'SPEED_FRONT_LEFT',
	'SPEED_FRONT_RIGHT',
	'SPEED_REAR_LEFT',
	'SPEED_REAR_RIGHT',
	'FRONT_LIDAR',
	'FRONT_ULTRASONIC',
	'REAR_ULTASONIC',
	'WHEEL_SPEED',
	'GPS_LOCATION',
	'GPS_SPEED',
	'GPS_DIRECTION',
	'MAGNETOMETER_DIRECTION'
];

export const useSensorSchema = () =>
	useMemo(
		() =>
			z.object({
				id: z.number().default(0),
				name: z
					.string()
					.min(3, 'Name must be at least 3 characters long.')
					.max(255, 'Name must be less than 255 characters long.'),
				sensor_type: z.enum(sensorTypeOptions as [string, ...string[]]),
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
			return schema.parse(sensor);
		},
		[schema]
	);
};

export const useValidateSensors = () => {
	const schema = useSensorSchema();
	return useCallback(
		(sensors: Partial<SensorState>[]) => {
			return sensors.map((sensor) => schema.parse(sensor));
		},
		[schema]
	);
};
