import { z } from 'zod';
import { CarState } from 'state/car/carSlice';
import { convertObjAttributes } from './utils';
import { useCallback, useMemo } from 'react';

export const useCarSchema = () =>
	useMemo(
		() =>
			z.object({
				vin: z.string().length(17, 'VIN must be 17 characters long'),
				name: z.string().max(255, 'Name must be less than 255 characters long').default('Car name'),
				color: z
					.string()
					.regex(/^#[0-9a-f]{6}$/i, 'Color must be a valid hex color code')
					.default('#FF41D5'),
				connected: z.boolean().default(false),
				created_at: z
					.string()
					.datetime()
					.default(() => new Date().toISOString())
			}),
		[]
	);

export const useValidateCar = () => {
	const schema = useCarSchema();
	return useCallback(
		(car: Partial<CarState>) => {
			return schema.parse(convertObjAttributes(car));
		},
		[schema]
	);
};

export const useValidateCars = () => {
	const schema = useCarSchema();
	return useCallback(
		(cars: Partial<CarState>[]) => {
			console.log(cars);
			return cars.map((car) => schema.parse(convertObjAttributes(car)));
		},
		[schema]
	);
};
