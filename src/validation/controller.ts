import { z } from 'zod';
import { ControllerState } from 'state/controller/controllerSlice';
import { convertObjAttributes } from './utils';
import { useCallback, useMemo } from 'react';

export const useControllerSchema = () =>
	useMemo(
		() =>
			z.object({
				id: z.number().default(0),
				name: z
					.string()
					.min(3, 'Name must be at least 3 characters long.')
					.max(255, 'Name must be less than 255 characters long.'),
				type: z
					.string()
					.min(3, 'Type must be at least 3 characters long.')
					.max(255, 'Type must be less than 255 characters long.'),
				description: z.string().default(''),
				vin: z.string().max(17, 'VIN must be at most 17 characters long.').optional(),
				firmware_id: z.number().nullable(),
				firmware_version: z.string().optional(),
				firmware_description: z.string().optional(),
				created_at: z
					.string()
					.datetime()
					.default(() => new Date().toISOString())
			}),
		[]
	);

export const useValidateController = () => {
	const schema = useControllerSchema();
	return useCallback(
		(controller: Partial<ControllerState>) => {
			return schema.parse(convertObjAttributes(controller));
		},
		[schema]
	);
};

export const useValidateControllers = () => {
	const schema = useControllerSchema();
	return useCallback(
		(controllers: Partial<ControllerState>[]) => {
			return controllers.map((controller) => schema.parse(convertObjAttributes(controller)));
		},
		[schema]
	);
};
