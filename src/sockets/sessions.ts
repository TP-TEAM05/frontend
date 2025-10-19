import {
	addSession,
	removeSession,
	saveMeasurement,
	sessionList,
	SessionState,
	SessionViewMode,
	setViewMode,
	UpdateVehicleState,
	useSessionOutputMapping,
	setHistoricalMeasurements
} from 'state/sessionSlice';
import { Message, useSendData } from './sockets';
import { useCallback } from 'react';
import { useValidateSession } from 'validation/session';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';

const useHandleList = () => {
	const dispatch = useDispatch();
	return useCallback(
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		(body: any) => {
			if (!body) return;
			if (body.length > 0) {
				const sessions: SessionState[] = body;
				dispatch(sessionList(sessions));
			}
		},
		[dispatch]
	);
};

const useHandleCreate = () => {
	const navigate = useNavigate();
	const dispatch = useDispatch();
	return useCallback(
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		(body: any) => {
			if (!body) return;
			const session = body as SessionState;
			dispatch(addSession(session));

			navigate(`/session/${session.id}`);
		},
		[dispatch, navigate]
	);
};

const useHandleUpdate = () => {
	// const navigate = useNavigate();
	const dispatch = useDispatch();
	return useCallback(
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		(body: any) => {
			if (!body) return;
			const session = body as SessionState;
			dispatch(removeSession(session.id));
			dispatch(addSession(session));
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
			const session = body as SessionState;
			dispatch(removeSession(session.id));
		},
		[dispatch]
	);
};

const useHandleLive = () => {
	const dispatch = useDispatch();
	return useCallback(
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		(body: any, session_id: number) => {
			if (!body) return;
			const update = body as UpdateVehicleState;
			dispatch(saveMeasurement({ update, session_id }));
		},
		[dispatch]
	);
};

const useHandleMeasurements = () => {
	const dispatch = useDispatch();
	return useCallback(
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		(body: any) => {
			if (!body) return;
			const measurements = body.measurements || [];
			const sampling = body.sampling;
			const totalCount = body.total_count || 0;
			const count = body.count || 0;

			console.log(`Loaded ${count} measurements (${sampling})`);

			dispatch(
				setHistoricalMeasurements({
					measurements,
					sampling,
					total_count: totalCount
				})
			);
		},
		[dispatch]
	);
};

export const useGetSessionNamespace = () => {
	const list = useHandleList();
	const create = useHandleCreate();
	const update = useHandleUpdate();
	const del = useHandleDelete();
	const live = useHandleLive();
	const measurements = useHandleMeasurements();
	return useCallback(
		(m: Message) => {
			switch (m.endpoint.split('/')[0]) {
				case 'list':
					list(m.body);
					break;
				case 'create':
					create(m.body);
					break;
				case 'start':
					update(m.body);
					break;
				case 'end':
					update(m.body);
					break;
				case 'delete':
					del(m.body);
					break;
				case 'live':
					live(m.body, parseInt(m.endpoint.split('/')[1]));
					break;
				case 'measurements':
					measurements(m.body);
					break;
				default:
					console.error('[Session] unknown endpoint: ', m.endpoint);
			}
		},
		[create, del, list, live, measurements, update]
	);
};

export const useCreateSession = () => {
	const validate = useValidateSession();
	const outputMapping = useSessionOutputMapping();
	const send = useSendData();

	return useCallback(
		(session: Partial<SessionState>) => {
			const data = validate(session);

			const outputData = outputMapping(data);

			send({
				namespace: 'session',
				endpoint: 'create',
				body: outputData
			});
		},
		[outputMapping, send, validate]
	);
};

export const useStartSession = () => {
	const send = useSendData();

	return useCallback(
		(sessionId: number) => {
			send({
				namespace: 'session',
				endpoint: 'start',
				body: { id: sessionId }
			});
		},
		[send]
	);
};

export const useEndSession = () => {
	const send = useSendData();

	return useCallback(
		(sessionId: number) => {
			send({
				namespace: 'session',
				endpoint: 'end',
				body: { id: sessionId }
			});
		},
		[send]
	);
};

export const useDeleteSession = () => {
	const validate = useValidateSession();
	const outputMapping = useSessionOutputMapping();
	const send = useSendData();

	return useCallback(
		(session: Partial<SessionState>) => {
			const data = validate(session);

			const outputData = outputMapping(data);

			send({
				namespace: 'session',
				endpoint: 'delete',
				body: outputData
			});
		},
		[send, validate]
	);
};

export const useGetMeasurements = () => {
	const send = useSendData();

	return useCallback(
		(sessionId: number) => {
			send({
				namespace: 'session',
				endpoint: 'measurements',
				body: { session_id: sessionId }
			});
		},
		[send]
	);
};

export const useSetViewMode = () => {
	const dispatch = useDispatch();
	return useCallback(
		(viewMode: SessionViewMode) => {
			dispatch(setViewMode(viewMode));
		},
		[dispatch]
	);
};
