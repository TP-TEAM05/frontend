import { useCallback } from 'react';
import { useSendData, Message } from './sockets';

export const useGetManualControlNamespace = () => {
	return useCallback((m: Message) => {
		switch (m.endpoint) {
			case 'send_command':
				// Response from backend after sending command
				if (m.body && 'error' in m.body) {
					console.error('[ManualControl] Error:', m.body.error);
				}
				break;
			default:
				console.error('[ManualControl] unknown endpoint: ', m.endpoint);
		}
	}, []);
};

export const useSendManualControl = () => {
	const send = useSendData();

	return useCallback(
		(vin: string, direction: number, speed: number) => {
			send({
				namespace: 'manual_control',
				endpoint: 'send_command',
				body: {
					vin,
					direction,
					speed
				}
			});
		},
		[send]
	);
};
