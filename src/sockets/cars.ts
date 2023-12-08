import { carList } from 'state/car/carSlice';
import { Message } from './sockets';
import { carsValidation } from 'validation/car';
import { useCallback } from 'react';
import { useDispatch } from 'react-redux';

const useHandleList = () => {
	const dispatch = useDispatch();
	return useCallback(
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		(body: any) => {
			if (!body) return;
			const cars = carsValidation(body);
			dispatch(carList(cars));
		},
		[dispatch]
	);
};

export const useGetCarNamespace = () => {
	const list = useHandleList();
	return useCallback(
		(m: Message) => {
			switch (m.endpoint) {
				case 'list':
					list(m.body);
					break;
				default:
					console.error('[Car] unknown endpoint: ', m.endpoint);
			}
		},
		[list]
	);
};
