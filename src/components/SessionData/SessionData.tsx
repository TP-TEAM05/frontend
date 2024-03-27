import React from 'react';
import { useParams } from 'react-router-dom';
import ChartWrapper from 'components/Charts/ChartWrapper/ChartWrapper';

export default function SessionData() {
	const { id } = useParams();

	return (
		<div id="session-data">
			<div className="h-1/2 flex">
				<div className="w-1/2 h-full">
					<ChartWrapper sessionId={id!} />
				</div>
				<div className="w-1/2 h-full">
					<ChartWrapper sessionId={id!} />
				</div>
			</div>
			<div className="h-1/2 flex">
				<div className="w-1/2 h-full">
					<ChartWrapper sessionId={id!} />
				</div>
				<div className="w-1/2 h-full">
					<ChartWrapper sessionId={id!} />
				</div>
			</div>
		</div>
	);
}
