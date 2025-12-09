import { useEffect } from 'react';
import { useNamespacesMapping } from './useNamespacesMapping';
import { useDispatch } from 'react-redux';
import { setOpen } from 'state/socketOpenSlice';

export const manager = new WebSocket(process.env.REACT_APP_WS_SERVER_GO as string);

export interface Message {
	namespace: string;
	endpoint: string;
	body: object;
	error?: object;
}

// export const useSendData = () => {
// 	if (manager.readyState !== manager.OPEN) {
// 		console.warn('Socket not ready');
// 		// eslint-disable-next-line @typescript-eslint/no-unused-vars
// 		return (_: Message) => {
// 			return undefined;
// 		};
// 	}
// 	return (data: Message) => {
// 		manager.send(JSON.stringify(data));
// 	};
// };

const queue: Message[] = [];

manager.onopen = () => {
    queue.forEach(msg => manager.send(JSON.stringify(msg)));
    queue.length = 0;
};

export const useSendData = () => {
    return (data: Message) => {
        if (manager.readyState === WebSocket.OPEN) {
            manager.send(JSON.stringify(data));
        } else {
            queue.push(data);
        }
    };
};

export const useSockets = () => {
	const mapping = useNamespacesMapping();
	const dispatch = useDispatch();

	return useEffect(() => {
		manager.onopen = () => {
			console.log('connected to go backend');
			dispatch(setOpen(true));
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
			manager.send(
				JSON.stringify({
					namespace: 'firmware',
					endpoint: 'list',
					body: {}
				})
			);
		};

		manager.onmessage = (message) => {
			if (!message) {
				console.log('invalid message', message);
				return;
			}
			const data: Message = JSON.parse(message.data);

			if (data.namespace === undefined) {
				return;
			}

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

// Expose websocket globally for debugging
// @ts-ignore
window.wsManager = manager;