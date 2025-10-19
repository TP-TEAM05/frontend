import React from 'react';
import { ResponsiveLine, Serie } from '@nivo/line';

export default function LineChart(props: { data: Serie[]; xLabel?: string; yLabel?: string }) {
	return (
		<ResponsiveLine
			data={props.data}
			colors={{ scheme: 'paired' }}
			margin={{ top: 30, right: 130, bottom: 60, left: 80 }}
			xScale={{
				type: 'linear',
				min: 'auto',
				max: 'auto'
			}}
			yScale={{
				type: 'linear',
				min: 'auto',
				max: 'auto'
			}}
			axisTop={null}
			axisRight={null}
			axisBottom={{
				tickSize: 5,
				tickPadding: 5,
				tickRotation: 0,
				tickValues: 5,
				legend: props.xLabel,
				legendOffset: 40,
				legendPosition: 'middle',
				truncateTickAt: 0
			}}
			axisLeft={{
				tickSize: 5,
				tickPadding: 5,
				tickRotation: 0,
				legend: props.yLabel,
				legendOffset: -60,
				legendPosition: 'middle',
				truncateTickAt: 0
			}}
			pointSize={6}
			pointColor={{ theme: 'background' }}
			pointBorderWidth={2}
			pointBorderColor={{ from: 'serieColor' }}
			pointLabelYOffset={-12}
			enableTouchCrosshair={true}
			useMesh={true}
			legends={[
				{
					anchor: 'bottom-right',
					direction: 'column',
					justify: false,
					translateX: 120,
					translateY: 0,
					itemsSpacing: 2,
					itemWidth: 100,
					itemHeight: 20,
					itemDirection: 'left-to-right',
					itemOpacity: 0.85,
					symbolSize: 12,
					symbolShape: 'circle',
					symbolBorderColor: 'rgba(0, 0, 0, .5)'
				}
			]}
		/>
	);
}
