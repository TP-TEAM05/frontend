import React from 'react';
import { ResponsiveScatterPlot, ScatterPlotDatum, ScatterPlotRawSerie } from '@nivo/scatterplot';

export default function ScatterPlot(props: {
	data: ScatterPlotRawSerie<ScatterPlotDatum>[];
	title?: string;
	xLabel?: string;
	yLabel?: string;
}) {
	return (
		<div className="flex flex-col h-full">
			{props.title && <h2 className="w-full text-center pt-4 text-lg">JOZEF</h2>}
			<ResponsiveScatterPlot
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
				// blendMode="multiply"
				axisTop={null}
				axisRight={null}
				axisBottom={{
					tickSize: 5,
					tickPadding: 5,
					tickRotation: 0,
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
		</div>
	);
}
