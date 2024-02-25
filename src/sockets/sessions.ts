import {
	addSession,
	removeSession,
	saveMeasurement,
	sessionList,
	SessionState,
	UpdateVehicleState,
	useSessionOutputMapping
} from 'state/session/sessionSlice';
import { Message, useSendData } from './sockets';
import { useCallback } from 'react';
import { useValidateSession } from 'validation/session';
import { convertObjAttributes } from 'validation/utils';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';

const useHandleList = () => {
	const dispatch = useDispatch();
	return useCallback(
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		(body: any) => {
			if (!body) return;
			if (body.length > 0) {
				// eslint-disable-next-line @typescript-eslint/no-explicit-any
				const sessions: SessionState[] = body.map((s: any) => convertObjAttributes(s));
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
			const session = convertObjAttributes(body) as SessionState;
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
			const session = convertObjAttributes(body) as SessionState;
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
			const session = convertObjAttributes(body) as SessionState;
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
			const update = convertObjAttributes(body) as UpdateVehicleState;
			dispatch(saveMeasurement({ update, session_id }));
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
	return useCallback(
		(m: Message) => {
			switch (m.endpoint.split('/')[0]) {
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
				case 'live':
					live(m.body, parseInt(m.endpoint.split('/')[1]));
					break;
				default:
					console.error('[Session] unknown endpoint: ', m.endpoint);
			}
		},
		[create, list]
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

export const useUpdateSession = () => {
	const validate = useValidateSession();
	const outputMapping = useSessionOutputMapping();
	const send = useSendData();

	return useCallback(
		(session: Partial<SessionState>) => {
			const data = validate(session);

			const outputData = outputMapping(data);

			send({
				namespace: 'session',
				endpoint: 'update',
				body: outputData
			});
		},
		[send, validate]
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
