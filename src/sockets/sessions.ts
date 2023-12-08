import { addSession, sessionList, SessionState } from 'state/session/sessionSlice';
import { Message, useSendData } from './sockets';
import { useCallback } from 'react';
import { useValidateSession } from 'validation/session';
import { useSessionOutputMapping } from 'pages/NewSession/useOutputMapping';
import { convertObjAttributes } from 'validation/utils';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';

const useHandleList = () => {
	const dispatch = useDispatch();
	return useCallback(
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		(body: any) => {
			if (!body) return;
			// eslint-disable-next-line @typescript-eslint/no-explicit-any
			const sessions: SessionState[] = body.map((s: any) => convertObjAttributes(s));
			dispatch(sessionList(sessions));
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

export const useGetSessionNamespace = () => {
	const list = useHandleList();
	const create = useHandleCreate();
	return useCallback(
		(m: Message) => {
			switch (m.endpoint) {
				case 'list':
					list(m.body);
					break;
				case 'create':
					create(m.body);
					break;
				default:
					console.error('Session: unknown endpoint: ', m.endpoint);
			}
		},
		[create, list]
	);
};

export function getSession() {}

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
