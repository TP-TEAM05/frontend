import { z } from 'zod';
import { CarState } from 'state/carSlice';
import { useCallback, useMemo } from 'react';

export const useCarSchema = () =>
	useMemo(
		() =>
			z.object({
				vin: z.string().max(17, 'VIN must be at most 17 characters long.'),
				name: z
					.string()
					.max(255, 'Name must be less than 255 characters long.')
					.default('Car name'),
				color: z
					.string()
					.regex(/^#[0-9a-f]{6}$/i, 'Color must be a valid hex color code.')
					.default('#FF41D5'),
				connected: z.boolean().default(false),
				created_at: z
					.string()
					.datetime()
					.default(() => new Date().toISOString()),
				session_id: z.number().optional(),
				is_controlled_by_user: z.boolean().optional()
			}),
		[]
	);

export const useValidateCar = () => {
	const schema = useCarSchema();
	return useCallback(
		(car: Partial<CarState>) => {
			return schema.parse(car);
		},
		[schema]
	);
};

export const useValidateCars = () => {
	const schema = useCarSchema();
	return useCallback(
		(cars: Partial<CarState>[]) => {
			return cars.map((car) => schema.parse(car));
		},
		[schema]
	);
};
