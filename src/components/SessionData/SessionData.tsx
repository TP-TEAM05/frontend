import React, { useMemo } from 'react';
import { BarDatum } from '@nivo/bar';
import { useSelector } from 'react-redux';
import { RootState } from 'state/store';
import { useParams } from 'react-router-dom';
import { Serie } from '@nivo/line';
import { ScatterPlotDatum, ScatterPlotRawSerie } from '@nivo/scatterplot';
import ChartWrapper from 'components/Charts/ChartWrapper/ChartWrapper';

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

	const { id } = useParams();

	const session = useSelector((state: RootState) =>
		state.sessions.sessions.find((session) => session.id?.toString() === id)
	);

	const speedData: Serie[] = useMemo(() => {
		const data = session!.cars.map((car) => {
			if (!car.vehicleStateHistory) {
				return {
					id: car.name,
					data: []
				} as Serie;
			}
			return {
				id: car.name,
				data: car.vehicleStateHistory?.map((state) => {
					return { x: state.timestamp! / 1000, y: state.speed };
				})
			} as Serie;
		});
		return data;
	}, [session]);

	const frontUltrasonicData: Serie[] = useMemo(() => {
		const data = session!.cars.map((car) => {
			if (!car.vehicleStateHistory) {
				return {
					id: car.name,
					data: []
				} as Serie;
			}
			return {
				id: car.name,
				data: car.vehicleStateHistory?.map((state) => {
					return { x: state.timestamp! / 1000, y: state.front_ultrasonic };
				})
			} as Serie;
		});
		return data;
	}, [session]);

	const positionData: ScatterPlotRawSerie<ScatterPlotDatum>[] = useMemo(() => {
		const data = session!.cars.map((car) => {
			if (!car.vehicleStateHistory) {
				return {
					id: car.name,
					data: []
				} as ScatterPlotRawSerie<ScatterPlotDatum>;
			}
			return {
				id: car.name,
				data: car.vehicleStateHistory?.map((state) => {
					return { x: state.longitude, y: state.latitude };
				})
			} as ScatterPlotRawSerie<ScatterPlotDatum>;
		});
		return data;
	}, [session]);

	return (
		<div id="session-data">
			<div className="h-1/2 flex">
				<div className="w-1/2 h-full">
					<ChartWrapper
						type={'bar'}
						data={data}
						keys={['sandwich', 'burger']}
						indexBy={'country'}
						title={'Števo'}
					/>
				</div>
				<div className="w-1/2 h-full">
					<ChartWrapper type={'line'} data={speedData} xLabel={'Time'} yLabel={'Speed'} />
				</div>
			</div>
			<div className="h-1/2 flex">
				<div className="w-1/2 h-full">
					<ChartWrapper
						type={'line'}
						data={frontUltrasonicData}
						xLabel={'Time'}
						yLabel={'Distance Front Ultrasonic'}
					/>
				</div>
				<div className="w-1/2 h-full">
					<ChartWrapper
						type={'scatter'}
						data={positionData}
						xLabel={'Longitude'}
						yLabel={'Latitude'}
					/>
				</div>
			</div>
		</div>
	);
}
