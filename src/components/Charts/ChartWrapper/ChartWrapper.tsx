import React, { useMemo, useState } from 'react';
import { Serie } from '@nivo/line';
import { ScatterPlotDatum, ScatterPlotRawSerie } from '@nivo/scatterplot';
import LineChart from 'components/Charts/LineChart/LineChart';
import ScatterPlot from 'components/Charts/ScatterPlot/ScatterPlot';
import { useSelector } from 'react-redux';
import { RootState } from 'state/store';
import {
	VEHICLE_STATE_TYPE_NAMES,
	VEHICLE_STATE_TYPES,
	VehicleStateTypes
} from 'state/session/sessionSlice';

export default function ChartWrapper(props: { sessionId: string }) {
	const session = useSelector((state: RootState) =>
		state.sessions.sessions.find((session) => session.id?.toString() === props.sessionId)
	);

	const [type, setType] = useState('line' as 'bar' | 'line' | 'scatter');

	const [timeSlot, setTimeSlot] = useState(0);
	const [dataColumn, setDataColumn] = useState('speed' as VehicleStateTypes);
	const [labelColumn, setLabelColumn] = useState('timestamp' as VehicleStateTypes);

	const data = useMemo(() => {
		return session!.cars.map((car) => {
			const newestTimestamp = car.vehicleStateHistory?.reduce(
				(acc, cur) => (cur.timestamp! > acc ? cur.timestamp! : acc),
				0
			);
			if (!car.vehicleStateHistory) {
				return {
					id: car.name,
					data: []
				};
			}
			return {
				id: car.name,
				data: car.vehicleStateHistory
					?.filter((state) => {
						if (timeSlot == 0) {
							return true;
						}
						return newestTimestamp! - state.timestamp! < timeSlot;
					})
					.map((state) => {
						if (labelColumn == 'timestamp') {
							return { x: state.timestamp!, y: state[dataColumn] };
						}
						return { x: state[labelColumn], y: state[dataColumn] };
					})
			};
		});
	}, [session, type, timeSlot, dataColumn, labelColumn]);

	const xLabel = useMemo(() => {
		return VEHICLE_STATE_TYPE_NAMES[VEHICLE_STATE_TYPES.findIndex((v) => v == labelColumn)];
	}, [labelColumn]);

	const yLabel = useMemo(() => {
		return VEHICLE_STATE_TYPE_NAMES[VEHICLE_STATE_TYPES.findIndex((v) => v == dataColumn)];
	}, [labelColumn]);

	const title = useMemo(() => {
		return (
			VEHICLE_STATE_TYPE_NAMES[VEHICLE_STATE_TYPES.findIndex((v) => v == dataColumn)] +
			' / ' +
			VEHICLE_STATE_TYPE_NAMES[VEHICLE_STATE_TYPES.findIndex((v) => v == labelColumn)]
		);
	}, [labelColumn, dataColumn]);

	return (
		<div className="flex flex-col h-full">
			<div className="flex justify-between items-center px-8 pt-4">
				<h2 className="text-left text-sm">{title ?? <span>&nbsp;</span>}</h2>
				<div>
					<select
						className="text-sm"
						name={'timeSlot'}
						value={timeSlot}
						onChange={(e) => setTimeSlot(parseInt(e.target.value))}>
						<option value={0}>All time</option>
						<option value={30}>Last 30 seconds</option>
						<option value={60}>Last minute</option>
						<option value={300}>Last 5 minutes</option>
						<option value={600}>Last 10 minutes</option>
					</select>
					<select
						className="text-sm"
						name={'type'}
						value={timeSlot}
						onChange={(e) => setType(e.target.value as 'bar' | 'line' | 'scatter')}>
						<option value={'line'}>Line</option>
						<option value={'scatter'}>Scatter</option>
						<option value={'bar'}>Bar</option>
					</select>
					<select
						className="text-sm"
						name={'dataColumn'}
						value={dataColumn}
						onChange={(e) => setDataColumn(e.target.value as VehicleStateTypes)}>
						{VEHICLE_STATE_TYPES.map((k, i) => (
							<option value={k} key={i}>
								{VEHICLE_STATE_TYPE_NAMES[i]}
							</option>
						))}
					</select>
					<select
						className="text-sm"
						name={'labelColumn'}
						value={labelColumn}
						onChange={(e) => setLabelColumn(e.target.value as VehicleStateTypes)}>
						{VEHICLE_STATE_TYPES.map((k, i) => (
							<option value={k} key={i}>
								{VEHICLE_STATE_TYPE_NAMES[i]}
							</option>
						))}
					</select>
				</div>
			</div>
			{/*{type === 'bar' && (*/}
			{/*	<BarChart data={data as BarDatum[]} indexBy={props.indexBy!} keys={props.keys!} />*/}
			{/*)}*/}
			{type === 'line' && <LineChart data={data as Serie[]} xLabel={xLabel} yLabel={yLabel} />}
			{type === 'scatter' && (
				<ScatterPlot
					data={data as ScatterPlotRawSerie<ScatterPlotDatum>[]}
					xLabel={xLabel}
					yLabel={yLabel}
				/>
			)}
		</div>
	);
}
