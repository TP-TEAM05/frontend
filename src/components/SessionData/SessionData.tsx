import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import ChartWrapper from 'components/Charts/ChartWrapper/ChartWrapper';

export default function SessionData() {
	const { id } = useParams();
	const [settingsOpened, setSettingsOpened] = useState(0);

	return (
		<div id="session-data">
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
