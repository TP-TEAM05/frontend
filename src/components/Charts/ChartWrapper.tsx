import React, { useMemo, useState } from 'react';
import { Serie } from '@nivo/line';
import { ScatterPlotDatum, ScatterPlotRawSerie } from '@nivo/scatterplot';
import LineChart from 'components/Charts/LineChart';
import ScatterPlot from 'components/Charts/ScatterPlot';
import { useSelector } from 'react-redux';
import { RootState } from 'state/store';
import {
	MeasurementData,
	VEHICLE_STATE_TYPE_NAMES,
	VEHICLE_STATE_TYPES,
	VehicleStateTypes
} from 'state/sessionSlice';
import { ReactComponent as CloseIcon } from 'assets/icons/close.svg';
import { ReactComponent as SettingsIcon } from 'assets/icons/settings.svg';
import { DateTime } from 'luxon';

export default function ChartWrapper(props: {
	sessionId: string;
	settingsOpened: number;
	settingsIndex: number;
	setSettingsOpened: (iSettings: number) => void;
}) {
	const session = useSelector((state: RootState) =>
		state.sessions.sessions.find((session) => session.id?.toString() === props.sessionId)
	);

	// Get historical measurements from state
	const historicalMeasurements = useSelector(
		(state: RootState) => state.sessions.historicalMeasurements
	);

	type ChartType = 'bar' | 'line' | 'scatter';
	const [type, setType] = useState('line' as ChartType);

	const [timeSlot, setTimeSlot] = useState(0);
	const [dataColumn, setDataColumn] = useState('speed' as VehicleStateTypes);
	const [labelColumn, setLabelColumn] = useState('time_spent' as VehicleStateTypes);

	const data = useMemo(() => {
		// For ended sessions, use historical measurements
		if (session?.ended_at) {
			const dataPerVin = new Map<string, MeasurementData[]>();

			// Group measurements by car VIN
			historicalMeasurements.forEach((measurement) => {
				const carVin = measurement.vin;
				if (!dataPerVin.has(carVin)) {
					dataPerVin.set(carVin, []);
				}
				dataPerVin.get(carVin)?.push(measurement);
			});

			// Process data for each car
			return session.cars.map((car) => {
				const measurements = dataPerVin.get(car.vin) || [];

				// Sort measurements by timestamp
				measurements.sort((a, b) => {
					const timeA = DateTime.fromISO(a.created_at);
					const timeB = DateTime.fromISO(b.created_at);
					return timeA.toMillis() - timeB.toMillis();
				});

				let earliestTimestamp: DateTime | null = null;
				if (measurements.length > 0) {
					earliestTimestamp = DateTime.fromISO(measurements[0].created_at);
				}

				// Create data points for chart
				const processedData = measurements.map((measurement) => {
					// Create a vehicle state-like object from the measurement data
					const currentTimestamp = DateTime.fromISO(measurement.created_at);

					// Calculate time_spent in seconds from the earliest timestamp
					const time_spent = earliestTimestamp
						? (currentTimestamp.toMillis() - earliestTimestamp.toMillis()) / 1000
						: 0;

					// Map sensor type to corresponding vehicle state property
					let valueX: number = 0;
					let valueY: number = 0;

					const columnMapping: Record<string, string> = {
						latitude: 'gps_location',
						longitude: 'gps_location'
					};

					if (labelColumn === 'time_spent') {
						valueX = time_spent;
					} else if (
						measurement.sensor_type.toLowerCase() === labelColumn ||
						columnMapping[labelColumn] === measurement.sensor_type.toLowerCase()
					) {
						switch (labelColumn) {
							case 'longitude':
								valueX = measurement.data2;
								console.log('measurement.data2', measurement.data2);
								break;
							default:
								valueX = measurement.data1;
								break;
						}
					}

					if (dataColumn === 'time_spent') {
						valueY = time_spent;
					} else if (
						measurement.sensor_type.toLowerCase() === dataColumn ||
						columnMapping[dataColumn] === measurement.sensor_type.toLowerCase()
					) {
						switch (dataColumn) {
							case 'longitude':
								valueY = measurement.data2;
								console.log('measurement.data2', measurement.data2);
								break;
							default:
								valueY = measurement.data1;
								break;
						}
					}

					return { x: valueX, y: valueY }; // Placeholder for other label columns
				});

				return {
					id: car.name,
					data: processedData
				};
			});
		}

		// For active sessions, use the existing logic with vehicleStateHistory
		return session!.cars.map((car) => {
			const newestTimestamp = car.vehicleStateHistory?.reduce(
				(acc, cur) => (cur.timestamp! > acc ? cur.timestamp! : acc),
				0
			);
			const oldestTimeSpent = car.vehicleStateHistory?.reduce(
				(acc, cur) => (acc === -1 || cur.time_spent! < acc ? cur.time_spent! : acc),
				-1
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
						if (labelColumn == 'time_spent') {
							return { x: state.time_spent! - oldestTimeSpent!, y: state[dataColumn] };
						}
						return { x: state[labelColumn], y: state[dataColumn] };
					})
			};
		});
	}, [session, historicalMeasurements, type, timeSlot, dataColumn, labelColumn]);

	const xLabel = useMemo(() => {
		return VEHICLE_STATE_TYPE_NAMES[VEHICLE_STATE_TYPES.findIndex((v) => v == labelColumn)];
	}, [labelColumn]);

	const yLabel = useMemo(() => {
		return VEHICLE_STATE_TYPE_NAMES[VEHICLE_STATE_TYPES.findIndex((v) => v == dataColumn)];
	}, [dataColumn]);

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
				<h2 className="text-left text-lg pr-4">{title ?? <span>&nbsp;</span>}</h2>
				<div className="relative">
					<button
						onClick={() => props.setSettingsOpened(props.settingsIndex)}
						className="text-primary">
						<SettingsIcon />
					</button>
					{props.settingsOpened === props.settingsIndex && (
						<div className="absolute top-0 right-0 bg-white z-10">
							<div className="pt-10 w-full relative border-2 border-primary shadow-[0_0_6px_0_rgba(0,0,0,0.15)] p-4 rounded-md">
								<button
									onClick={() => props.setSettingsOpened(0)}
									className="absolute top-1 right-1 h-8">
									<CloseIcon />
								</button>
								<div>
									<div className="flex">
										<div className="mb-2 px-2">
											<label htmlFor="timeSlot" className="text-sm">
												Time Slot
											</label>
											<select
												id="timeSlot"
												name={'timeSlot'}
												className="w-52 py-1 rounded-md ring-1 ring-inset ring-gray-300 bg-white focus:ring-1 focus:ring-primary"
												value={timeSlot}
												onChange={(e) => setTimeSlot(parseInt(e.target.value))}>
												<option value={0}>All time</option>
												<option value={30}>Last 30 seconds</option>
												<option value={60}>Last minute</option>
												<option value={300}>Last 5 minutes</option>
												<option value={600}>Last 10 minutes</option>
											</select>
										</div>
										<div className="mb-2 px-2">
											<label htmlFor="type" className="text-sm">
												Type
											</label>
											<select
												id="type"
												name={'type'}
												className="w-52 py-1 rounded-md ring-1 ring-inset ring-gray-300 bg-white focus:ring-1 focus:ring-primary"
												value={type}
												onChange={(e) => setType(e.target.value as ChartType)}>
												<option value={'line'}>Line</option>
												<option value={'scatter'}>Scatter</option>
												{/*<option value={'bar'}>Bar</option>*/}
											</select>
										</div>
									</div>
									<div className="flex">
										<div className="mb-2 px-2">
											<label htmlFor="labelColumn" className="text-sm">
												Label Column
											</label>
											<select
												id="labelColumn"
												name={'labelColumn'}
												className="w-52 py-1 rounded-md ring-1 ring-inset ring-gray-300 bg-white focus:ring-1 focus:ring-primary"
												value={labelColumn}
												onChange={(e) => setLabelColumn(e.target.value as VehicleStateTypes)}>
												{VEHICLE_STATE_TYPES.map((k, i) => (
													<option value={k} key={i}>
														{VEHICLE_STATE_TYPE_NAMES[i]}
													</option>
												))}
											</select>
										</div>
										<div className="mb-2 px-2">
											<label htmlFor="dataColumn" className="text-sm">
												Data Column
											</label>
											<select
												id="dataColumn"
												name={'dataColumn'}
												className="w-52 py-1 rounded-md ring-1 ring-inset ring-gray-300 bg-white focus:ring-1 focus:ring-primary"
												value={dataColumn}
												onChange={(e) => setDataColumn(e.target.value as VehicleStateTypes)}>
												{VEHICLE_STATE_TYPES.map((k, i) => (
													<option value={k} key={i}>
														{VEHICLE_STATE_TYPE_NAMES[i]}
													</option>
												))}
											</select>
										</div>
									</div>
								</div>
							</div>
						</div>
					)}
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
