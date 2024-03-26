import React from 'react';
import BarChart from 'components/Charts/BarChart/BarChart';
import LineChart from 'components/Charts/LineChart/LineChart';
import ScatterPlot from 'components/Charts/ScatterPlot/ScatterPlot';
import { BarDatum } from '@nivo/bar';

export default function SessionData() {
	const data: BarDatum[] = [
		{
			country: 'AD',
			sandwich: 138,
			burger: 100
		},
		{
			country: 'AL',
			sandwich: 107,
			burger: 100
		}
	];

	const scatterData = [
		{
			id: 'group A',
			data: [
				{
					x: 81,
					y: 48
				},
				{
					x: 39,
					y: 25
				},
				{
					x: 63,
					y: 14
				},
				{
					x: 88,
					y: 6
				},
				{
					x: 90,
					y: 69
				},
				{
					x: 55,
					y: 58
				},
				{
					x: 1,
					y: 107
				},
				{
					x: 24,
					y: 74
				}
			]
		},
		{
			id: 'group B',
			data: [
				{
					x: 87,
					y: 0
				},
				{
					x: 31,
					y: 117
				},
				{
					x: 20,
					y: 33
				},
				{
					x: 81,
					y: 63
				},
				{
					x: 9,
					y: 108
				},
				{
					x: 97,
					y: 118
				},
				{
					x: 75,
					y: 69
				},
				{
					x: 72,
					y: 38
				}
			]
		}
	];

	return (
		<div id="session-data">
			<div className="h-1/2 flex">
				<div className="w-1/2 h-full">
					<BarChart data={data} keys={['sandwich', 'burger']} indexBy={'country'} title={'Števo'} />
				</div>
				<div className="w-1/2 h-full">
					<LineChart data={scatterData} xLabel={'časo'} yLabel={'geschwindigkeit'} />
				</div>
			</div>
			<div className="h-1/2 flex">
				<div className="w-1/2 h-full">
					<ScatterPlot data={scatterData} xLabel={'časo'} yLabel={'geschwindigkeit'} />
				</div>
				<div className="w-1/2 h-full flex justify-center items-center">Another chart?</div>
			</div>
		</div>
	);
}
