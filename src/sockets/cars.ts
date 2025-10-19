import { addCar, carList, CarState, removeCar } from 'state/carSlice';
import { Message, useSendData } from './sockets';
import { useValidateCar, useValidateCars } from 'validation/car';
import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from 'state/store';

const useHandleList = () => {
	const dispatch = useDispatch();
	const validate = useValidateCars();
	return useCallback(
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		(body: any) => {
			if (!body) return;
			if (body.length > 0) {
				const cars = validate(body);
				dispatch(carList(cars));
			}
		},
		[dispatch, validate]
	);
};

const useHandleGet = () => {
	const dispatch = useDispatch();
	const validate = useValidateCar();
	return useCallback(
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		(body: any) => {
			if (!body) return;
			const car = body as CarState;
			dispatch(addCar(car));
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
			const car = body as CarState;
			dispatch(addCar(car));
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
			const car = body as CarState;
			dispatch(removeCar(car.vin));
			dispatch(addCar(car));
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
			const car = body as CarState;
			dispatch(removeCar(car.vin));
		},
		[dispatch]
	);
};

export const useGetCarNamespace = () => {
	const list = useHandleList();
	const create = useHandleCreate();
	const update = useHandleUpdate();
	const del = useHandleDelete();
	const get = useHandleGet();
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
				case 'get':
					get(m.body);
					break;
				default:
					console.error('[Car] unknown endpoint: ', m.endpoint);
			}
		},
		[list, create]
	);
};

export const useListCar = () => {
	const send = useSendData();

	return useCallback(() => {
		send({
			namespace: 'car',
			endpoint: 'list',
			body: {}
		});
	}, [send]);
};

export const useGetCar = () => {
	const send = useSendData();
	const selector = useSelector((state: RootState) => state.cars.cars);

	return useCallback(
		(vin: string) => {
			const car = selector.find((c) => c.vin === vin);
			if (car !== undefined) {
				return;
			}
			const data = { vin };

			send({
				namespace: 'car',
				endpoint: 'get',
				body: data
			});
		},
		[send, selector]
	);
};

export const useCreateCar = () => {
	const validate = useValidateCar();
	const send = useSendData();

	return useCallback(
		(car: Partial<CarState>) => {
			const data = validate(car);

			send({
				namespace: 'car',
				endpoint: 'create',
				body: data
			});
		},
		[send, validate]
	);
};

export const useUpdateCar = () => {
	const validate = useValidateCar();
	const send = useSendData();

	return useCallback(
		(car: Partial<CarState>) => {
			const data = validate(car);

			send({
				namespace: 'car',
				endpoint: 'update',
				body: data
			});
		},
		[send, validate]
	);
};

export const useDeleteCar = () => {
	const validate = useValidateCar();
	const send = useSendData();

	return useCallback(
		(car: Partial<CarState>) => {
			const data = validate(car);

			console.log(data.vin);
			send({
				namespace: 'car',
				endpoint: 'delete',
				body: data
			});
		},
		[send, validate]
	);
};
