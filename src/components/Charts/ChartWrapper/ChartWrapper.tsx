import React from 'react';
import { BarDatum } from '@nivo/bar';
import { Serie } from '@nivo/line';
import { ScatterPlotDatum, ScatterPlotRawSerie } from '@nivo/scatterplot';
import BarChart from 'components/Charts/BarChart/BarChart';
import LineChart from 'components/Charts/LineChart/LineChart';
import ScatterPlot from 'components/Charts/ScatterPlot/ScatterPlot';

export default function ChartWrapper(props: {
	type: 'bar' | 'line' | 'scatter';
	data: BarDatum[] | Serie[] | ScatterPlotRawSerie<ScatterPlotDatum>[];
	title?: string;
	xLabel?: string;
	yLabel?: string;
	xScaleType?: 'linear' | 'time';
	indexBy?: string; // in case of BarChart
	keys?: string[]; // in case of BarChart
}) {
	return (
		<div className="flex flex-col h-full">
			<div className="flex justify-between items-center px-8 pt-4">
				<h2 className="text-left text-lg">{props.title ?? <span>&nbsp;</span>}</h2>
				<div>dropdown</div>
			</div>
			{props.type === 'bar' && (
				<BarChart data={props.data as BarDatum[]} indexBy={props.indexBy!} keys={props.keys!} />
			)}
			{props.type === 'line' && (
				<LineChart
					data={props.data as Serie[]}
					xLabel={props.xLabel}
					yLabel={props.yLabel}
					xScaleType={props.xScaleType}
				/>
			)}
			{props.type === 'scatter' && (
				<ScatterPlot
					data={props.data as ScatterPlotRawSerie<ScatterPlotDatum>[]}
					xLabel={props.xLabel}
					yLabel={props.yLabel}
				/>
			)}
		</div>
	);
}
