import { z } from 'zod';
import { FirmwareState } from 'state/firmwareSlice';
import { useCallback, useMemo } from 'react';

export const useFirmwareSchema = () =>
	useMemo(
		() =>
			z.object({
				id: z.number().default(0),
				version: z
					.string()
					.min(1, 'Version must be at least 1 character long.')
					.max(255, 'Version must be less than 255 characters long.'),
				description: z.string().default(''),
				created_at: z
					.string()
					.datetime()
					.default(() => new Date().toISOString())
			}),
		[]
	);

export const useValidateFirmware = () => {
	const schema = useFirmwareSchema();
	return useCallback(
		(firmware: Partial<FirmwareState>) => {
			return schema.parse(firmware);
		},
		[schema]
	);
};

export const useValidateFirmwares = () => {
	const schema = useFirmwareSchema();
	return useCallback(
		(firmwares: Partial<FirmwareState>[]) => {
			return firmwares.map((firmware) => schema.parse(firmware));
		},
		[schema]
	);
};
