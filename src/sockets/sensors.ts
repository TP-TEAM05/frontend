import { addSensor, removeSensor, sensorList, SensorState } from 'state/sensor/sensorSlice';
import { Message, useSendData } from './sockets';
import { useValidateSensor, useValidateSensors } from 'validation/sensor';
import { useCallback } from 'react';
import { useDispatch } from 'react-redux';
import { convertObjAttributes } from 'validation/utils';

const useHandleList = () => {
	const dispatch = useDispatch();
	const validate = useValidateSensors();
	return useCallback(
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		(body: any) => {
			if (!body) return;
			if (body.length > 0) {
				const sensors = validate(body);
				dispatch(sensorList(sensors));
			}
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
			const sensor = convertObjAttributes(body) as SensorState;
			dispatch(addSensor(sensor));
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
			const sensor = convertObjAttributes(body) as SensorState;
			dispatch(removeSensor(sensor.id));
			dispatch(addSensor(sensor));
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
			const sensor = convertObjAttributes(body) as SensorState;
			dispatch(removeSensor(sensor.id));
		},
		[dispatch]
	);
};

export const useGetSensorNamespace = () => {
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
					console.error('[Sensor] unknown endpoint: ', m.endpoint);
			}
		},
		[list, create]
	);
};

export const useListSensor = () => {
	const send = useSendData();

	return useCallback(
		(controllerInstanceId: number | null) => {
			let data = {};
			if (controllerInstanceId !== null) {
				data = { controller_instance_id: controllerInstanceId };
			}

			send({
				namespace: 'sensor',
				endpoint: 'list',
				body: data
			});
		},
		[send]
	);
};

export const useCreateSensor = () => {
	const validate = useValidateSensor();
	const send = useSendData();

	return useCallback(
		(sensor: Partial<SensorState>) => {
			const data = validate(sensor);

			send({
				namespace: 'sensor',
				endpoint: 'create',
				body: data
			});
		},
		[send, validate]
	);
};

export const useUpdateSensor = () => {
	const validate = useValidateSensor();
	const send = useSendData();

	return useCallback(
		(sensor: Partial<SensorState>) => {
			const data = validate(sensor);

			send({
				namespace: 'sensor',
				endpoint: 'update',
				body: data
			});
		},
		[send, validate]
	);
};

export const useDeleteSensor = () => {
	const validate = useValidateSensor();
	const send = useSendData();

	return useCallback(
		(sensor: Partial<SensorState>) => {
			const data = validate(sensor);

			send({
				namespace: 'sensor',
				endpoint: 'delete',
				body: data
			});
		},
		[send, validate]
	);
};
