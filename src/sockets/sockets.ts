import { useEffect } from 'react';
import { useNamespacesMapping } from './useNamespacesMapping';
import { useDispatch } from 'react-redux';
import { setOpen } from 'state/socketOpen/socketOpenSlice';

export const manager = new WebSocket(process.env.REACT_APP_WS_SERVER_GO as string);

export interface Message {
	namespace: string;
	endpoint: string;
	body: object;
	error?: object;
}

export const useSendData = () => {
	if (manager.readyState !== manager.OPEN) {
		console.warn('Socket not ready');
		// eslint-disable-next-line @typescript-eslint/no-unused-vars
		return (_: Message) => {
			return undefined;
		};
	}
	return (data: Message) => {
		manager.send(JSON.stringify(data));
	};
};

export const useSockets = () => {
	const mapping = useNamespacesMapping();
	const dispatch = useDispatch();

	return useEffect(() => {
		manager.onopen = () => {
			console.log('connected to go backend');
			manager.send(
				JSON.stringify({
					namespace: 'car',
					endpoint: 'list',
					body: {}
				})
			);
			manager.send(
				JSON.stringify({
					namespace: 'session',
					endpoint: 'list',
					body: {}
				})
			);
			// manager.send(
			// 	JSON.stringify({
			// 		namespace: 'controller',
			// 		endpoint: 'list',
			// 		body: {}
			// 	})
			// );
			manager.send(
				JSON.stringify({
					namespace: 'sensor',
					endpoint: 'list',
					body: {}
				})
			);
			dispatch(setOpen(true));
		};

		manager.onmessage = (message) => {
			if (!message) {
				console.log('invalid message', message);
				return;
			}
			const data: Message = JSON.parse(message.data);

			const namespace = data.namespace as keyof typeof mapping;
			if (!mapping[namespace]) {
				console.error('Unknown namespace', message.data.namespace);
				return;
			}
			const handle = mapping[namespace];

			handle(data);
		};
	}, []);
};
