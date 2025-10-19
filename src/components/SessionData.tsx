import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState } from 'state/store';
import ChartWrapper from 'components/Charts/ChartWrapper';

export default function SessionData() {
	const { id } = useParams();
	const [settingsOpened, setSettingsOpened] = useState(0);

	// Get sampling information from state
	const samplingInfo = useSelector((state: RootState) => state.sessions.samplingInfo);
	const measurementsCount = useSelector(
		(state: RootState) => state.sessions.historicalMeasurements.length
	);

	return (
		<div id="session-data">
			{/* Display sampling information if available */}
			{samplingInfo && samplingInfo !== 'all' && (
				<div className="bg-amber-50 border border-amber-200 text-amber-800 p-2 mx-4 mt-2 rounded text-sm">
					<span className="font-bold">Notice:</span> Data has been sampled ({samplingInfo}) to
					improve performance. Currently displaying {measurementsCount} data points.
				</div>
			)}

			<div className="h-1/2 flex flex-wrap">
				{[1, 2, 3, 4].map((i) => (
					<div key={i} className="w-1/2 h-full">
						<ChartWrapper
							sessionId={id!}
							settingsOpened={settingsOpened}
							settingsIndex={i}
							setSettingsOpened={setSettingsOpened}
						/>
					</div>
				))}
			</div>
		</div>
	);
}
