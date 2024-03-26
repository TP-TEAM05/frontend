import React from 'react';
import BarChart from 'components/Charts/BarChart/BarChart';
import LineChart from 'components/Charts/LineChart/LineChart';
import ScatterPlot from 'components/Charts/ScatterPlot/ScatterPlot';
import { BarDatum } from '@nivo/bar';

export default function SessionData() {
	const data: BarDatum[] = [
		{
			country: 'AD',
			'hot dog': 102,
			'hot dogColor': 'hsl(67, 70%, 50%)',
			burger: 90,
			burgerColor: 'hsl(312, 70%, 50%)',
			sandwich: 138,
			sandwichColor: 'hsl(56, 70%, 50%)',
			kebab: 1,
			kebabColor: 'hsl(96, 70%, 50%)',
			fries: 155,
			friesColor: 'hsl(65, 70%, 50%)',
			donut: 159,
			donutColor: 'hsl(138, 70%, 50%)'
		},
		{
			country: 'AL',
			'hot dog': 9,
			'hot dogColor': 'hsl(300, 70%, 50%)',
			burger: 158,
			burgerColor: 'hsl(37, 70%, 50%)',
			sandwich: 107,
			sandwichColor: 'hsl(301, 70%, 50%)',
			kebab: 192,
			kebabColor: 'hsl(180, 70%, 50%)',
			fries: 150,
			friesColor: 'hsl(330, 70%, 50%)',
			donut: 94,
			donutColor: 'hsl(101, 70%, 50%)'
		}
	];

	const lineData = [
		{
			id: 'japan',
			color: 'hsl(201, 70%, 50%)',
			data: [
				{
					x: 'plane',
					y: 287
				},
				{
					x: 'helicopter',
					y: 261
				},
				{
					x: 'boat',
					y: 282
				},
				{
					x: 'train',
					y: 205
				},
				{
					x: 'subway',
					y: 4
				},
				{
					x: 'bus',
					y: 71
				},
				{
					x: 'car',
					y: 263
				},
				{
					x: 'moto',
					y: 177
				},
				{
					x: 'bicycle',
					y: 271
				},
				{
					x: 'horse',
					y: 64
				},
				{
					x: 'skateboard',
					y: 185
				},
				{
					x: 'others',
					y: 229
				}
			]
		},
		{
			id: 'norway',
			color: 'hsl(36, 70%, 50%)',
			data: [
				{
					x: 'plane',
					y: 172
				},
				{
					x: 'helicopter',
					y: 158
				},
				{
					x: 'boat',
					y: 35
				},
				{
					x: 'train',
					y: 261
				},
				{
					x: 'subway',
					y: 74
				},
				{
					x: 'bus',
					y: 129
				},
				{
					x: 'car',
					y: 290
				},
				{
					x: 'moto',
					y: 253
				},
				{
					x: 'bicycle',
					y: 38
				},
				{
					x: 'horse',
					y: 12
				},
				{
					x: 'skateboard',
					y: 164
				},
				{
					x: 'others',
					y: 123
				}
			]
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
				},
				{
					x: 9,
					y: 59
				},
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
					<BarChart data={data} />
				</div>
				<div className="w-1/2 h-full">
					<LineChart data={lineData} />
				</div>
			</div>
			<div className="h-1/2 flex">
				<div className="w-1/2 h-full">
					<ScatterPlot data={scatterData} />
				</div>
				<div className="w-1/2 h-full flex justify-center items-center">Another chart?</div>
			</div>
		</div>
	);
}
