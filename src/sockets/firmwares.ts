import { addFirmware, firmwareList, FirmwareState, removeFirmware } from 'state/firmwareSlice';
import { Message, useSendData } from './sockets';
import { useValidateFirmware, useValidateFirmwares } from 'validation/firmware';
import { useCallback } from 'react';
import { useDispatch } from 'react-redux';

const useHandleList = () => {
	const dispatch = useDispatch();
	const validate = useValidateFirmwares();
	return useCallback(
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		(body: any) => {
			if (!body) return;
			const firmwares = validate(body);
			dispatch(firmwareList(firmwares));
		},
		[dispatch, validate]
	);
};

const useHandleCreate = () => {
	// const navigate = useNavigate();
	const dispatch = useDispatch();
	return useCallback(
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		(body: any) => {
			if (!body) return;
			const firmware = body as FirmwareState;
			dispatch(addFirmware(firmware));
		},
		[dispatch]
	);
};

const useHandleUpdate = () => {
	// const navigate = useNavigate();
	const dispatch = useDispatch();
	return useCallback(
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		(body: any) => {
			if (!body) return;
			const firmware = body as FirmwareState;
			dispatch(removeFirmware(firmware.id));
			dispatch(addFirmware(firmware));
		},
		[dispatch]
	);
};

const useHandleDelete = () => {
	// const navigate = useNavigate();
	const dispatch = useDispatch();
	return useCallback(
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		(body: any) => {
			if (!body) return;
			const firmware = body as FirmwareState;
			dispatch(removeFirmware(firmware.id));
		},
		[dispatch]
	);
};

export const useGetFirmwareNamespace = () => {
	const list = useHandleList();
	const create = useHandleCreate();
	const update = useHandleUpdate();
	const del = useHandleDelete();
	return useCallback(
		(m: Message) => {
			switch (m.endpoint) {
				case 'list':
					list(m.body);
					break;
				case 'create':
					create(m.body);
					break;
				case 'update':
					update(m.body);
					break;
				case 'delete':
					del(m.body);
					break;
				default:
					console.error('[Firmware] unknown endpoint: ', m.endpoint);
			}
		},
		[list, create]
	);
};

export const useListFirmware = () => {
	const send = useSendData();

	return useCallback(() => {
		send({
			namespace: 'firmware',
			endpoint: 'list',
			body: {}
		});
	}, [send]);
};

export const useCreateFirmware = () => {
	const validate = useValidateFirmware();
	const send = useSendData();

	return useCallback(
		(firmware: Partial<FirmwareState>) => {
			const data = validate(firmware);

			send({
				namespace: 'firmware',
				endpoint: 'create',
				body: data
			});
		},
		[send, validate]
	);
};

export const useUpdateFirmware = () => {
	const validate = useValidateFirmware();
	const send = useSendData();

	return useCallback(
		(firmware: Partial<FirmwareState>) => {
			const data = validate(firmware);

			send({
				namespace: 'firmware',
				endpoint: 'update',
				body: data
			});
		},
		[send, validate]
	);
};

export const useDeleteFirmware = () => {
	const validate = useValidateFirmware();
	const send = useSendData();

	return useCallback(
		(firmware: Partial<FirmwareState>) => {
			const data = validate(firmware);

			send({
				namespace: 'firmware',
				endpoint: 'delete',
				body: data
			});
		},
		[send, validate]
	);
};
