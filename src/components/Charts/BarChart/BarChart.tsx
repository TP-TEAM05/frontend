import React from 'react';
import { BarDatum, ResponsiveBar } from '@nivo/bar';

export default function BarChart(props: {
	data: BarDatum[];
	indexBy: string;
	keys: string[];
	title?: string;
}) {
	return (
		<div className="flex flex-col h-full">
			{props.title && <h2 className="w-full text-center pt-4 text-lg">{props.title}</h2>}
			{/*<div>*/}
			<ResponsiveBar
				data={props.data}
				keys={props.keys}
				indexBy={props.indexBy}
				margin={{ top: 30, right: 130, bottom: 50, left: 60 }}
				padding={0.3}
				valueScale={{ type: 'linear' }}
				colors={{ scheme: 'paired' }}
				axisTop={null}
				axisRight={null}
				axisBottom={{
					tickSize: 5,
					tickPadding: 5,
					tickRotation: 0,
					legend: props.indexBy,
					legendPosition: 'middle',
					legendOffset: 40,
					truncateTickAt: 0
				}}
				axisLeft={{
					tickSize: 5,
					tickPadding: 5,
					tickRotation: 0,
					// legend: ,
					legendPosition: 'middle',
					legendOffset: -40,
					truncateTickAt: 0
				}}
				// labelSkipWidth={12}
				// labelSkipHeight={48}
				// labelTextColor={{
				// 	from: 'color',
				// 	modifiers: [['darker', 1.6]]
				// }}
				legends={[
					{
						dataFrom: 'keys',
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
				role="application"
			/>
			{/*</div>*/}
		</div>
	);
}
