import {
	addController,
	controllerList,
	ControllerState,
	removeController
} from 'state/controller/controllerSlice';
import { Message, useSendData } from './sockets';
import { useValidateController, useValidateControllers } from 'validation/controller';
import { useCallback } from 'react';
import { useDispatch } from 'react-redux';
import { convertObjAttributes } from 'validation/utils';

const useHandleList = () => {
	const dispatch = useDispatch();
	const validate = useValidateControllers();
	return useCallback(
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		(body: any) => {
			if (!body) return;
			const controllers = validate(body);
			dispatch(controllerList(controllers));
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
			const controller = convertObjAttributes(body) as ControllerState;
			dispatch(addController(controller));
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
			const controller = convertObjAttributes(body) as ControllerState;
			dispatch(removeController(controller.id));
			dispatch(addController(controller));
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
			const controller = convertObjAttributes(body) as ControllerState;
			dispatch(removeController(controller.id));
		},
		[dispatch]
	);
};

export const useGetControllerNamespace = () => {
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
					console.error('[Controller] unknown endpoint: ', m.endpoint);
			}
		},
		[list, create]
	);
};

export const useListController = () => {
	const send = useSendData();

	return useCallback(
		(carVin: string | null) => {
			let data = {};
			if (carVin !== null) {
				data = { car_vin: carVin };
			}

			send({
				namespace: 'controller',
				endpoint: 'list',
				body: data
			});
		},
		[send]
	);
};

export const useCreateController = () => {
	const validate = useValidateController();
	const send = useSendData();

	return useCallback(
		(controller: Partial<ControllerState>) => {
			console.log('validujem', controller);
			const data = validate(controller);

			send({
				namespace: 'controller',
				endpoint: 'create',
				body: data
			});
		},
		[send, validate]
	);
};

export const useUpdateController = () => {
	const validate = useValidateController();
	const send = useSendData();

	return useCallback(
		(controller: Partial<ControllerState>) => {
			const data = validate(controller);

			send({
				namespace: 'controller',
				endpoint: 'update',
				body: data
			});
		},
		[send, validate]
	);
};

export const useDeleteController = () => {
	const validate = useValidateController();
	const send = useSendData();

	return useCallback(
		(controller: Partial<ControllerState>) => {
			const data = validate(controller);

			send({
				namespace: 'controller',
				endpoint: 'delete',
				body: data
			});
		},
		[send, validate]
	);
};
