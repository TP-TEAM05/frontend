import React, { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from 'state/store';
import {
	startManualControl,
	stopManualControl,
	setGamepadConnected
} from 'state/manualControlSlice';
import { useGamepad } from 'hooks/useGamepad';
import { useSendManualControl } from 'sockets/manualControl';

export default function ManualControl() {
	const dispatch = useDispatch();
	const { isActive, controlledVin, gamepadConnected } = useSelector(
		(state: RootState) => state.manualControl
	);
	const cars = useSelector((state: RootState) => state.cars.cars);
	const [gamepadState, controls] = useGamepad();
	const sendManualControl = useSendManualControl();
	const lastSentCommand = useRef({ direction: 0, speed: 0 });

	useEffect(() => {
		dispatch(setGamepadConnected(gamepadState.connected));
	}, [gamepadState.connected, dispatch]);

	useEffect(() => {
		if (!isActive || !controlledVin) return;

		const SEND_INTERVAL = 100;
		const THRESHOLD = 0.05;

		const interval = setInterval(() => {
			console.log("interval tick", controls.direction, controls.speed);
			const directionChanged =
				Math.abs(controls.direction - lastSentCommand.current.direction) > THRESHOLD;
			const speedChanged =
				Math.abs(controls.speed - lastSentCommand.current.speed) > THRESHOLD;

			if (directionChanged || speedChanged) {
				console.log("sending command...");  // TEMP LOG
				sendManualControl(controlledVin, controls.direction, controls.speed);
				lastSentCommand.current = {
					direction: controls.direction,
					speed: controls.speed
				};
			}
		}, SEND_INTERVAL);

		// let last = Date.now();

		// const interval = setInterval(() => {
		// 	const now = Date.now();
		// 	console.log("Δ", now - last);
		// 	last = now;
		// }, 100);

		return () => clearInterval(interval);
	// }, [isActive, controlledVin, controls, sendManualControl]);
	}, [isActive, controlledVin, sendManualControl]);

	const handleStartControl = (vin: string) => {
		if (!gamepadConnected) {
			alert('Please connect a gamepad first!');
			return;
		}
		dispatch(startManualControl(vin));
	};

	const handleStopControl = () => {
		if (controlledVin) {
			sendManualControl(controlledVin, 0, 0);
		}
		dispatch(stopManualControl());
	};

	return (
		<div className="ManualControl p-4 bg-white rounded-lg shadow-md">
			<h2 className="text-xl font-bold mb-4">Manual Control</h2>

			<div className="mb-4">
				<h3 className="font-semibold mb-2">Gamepad Status</h3>
				<div className="flex items-center gap-2">
					<div
						className={`w-3 h-3 rounded-full ${
							gamepadConnected ? 'bg-green-500' : 'bg-red-500'
						}`}
					/>
					<span>{gamepadConnected ? 'Connected' : 'Disconnected'}</span>
				</div>
				{gamepadConnected && gamepadState.id && (
					<p className="text-sm text-gray-600 mt-1">{gamepadState.id}</p>
				)}
			</div>

			{gamepadConnected && (
				<div className="mb-4">
					<h3 className="font-semibold mb-2">Controls</h3>
					<div className="grid grid-cols-2 gap-4">
						<div>
							<p className="text-sm text-gray-600">Direction</p>
							<div className="flex items-center gap-2">
								<div className="w-full bg-gray-200 h-2 rounded">
									<div
										className="bg-blue-500 h-2 rounded"
										style={{
											width: `${Math.abs(controls.direction) * 100}%`,
											marginLeft:
												controls.direction < 0
													? `${(1 + controls.direction) * 100}%`
													: '0'
										}}
									/>
								</div>
								<span className="text-sm font-mono w-16">
									{controls.direction.toFixed(2)}
								</span>
							</div>
						</div>
						<div>
							<p className="text-sm text-gray-600">Speed</p>
							<div className="flex items-center gap-2">
								<div className="w-full bg-gray-200 h-2 rounded">
									<div
										className="bg-green-500 h-2 rounded"
										style={{
											width: `${Math.abs(controls.speed) * 100}%`,
											marginLeft:
												controls.speed < 0 ? `${(1 + controls.speed) * 100}%` : '0'
										}}
									/>
								</div>
								<span className="text-sm font-mono w-16">{controls.speed.toFixed(2)}</span>
							</div>
						</div>
					</div>
				</div>
			)}

			<div className="mb-4">
				<h3 className="font-semibold mb-2">Select Car to Control</h3>
				{isActive && controlledVin ? (
					<div className="flex items-center justify-between p-3 bg-green-100 rounded border border-green-300">
						<span className="font-semibold">
							Controlling: {cars.find((c) => c.vin === controlledVin)?.name || controlledVin}
						</span>
						<button
							onClick={handleStopControl}
							className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600">
							Stop Control
						</button>
					</div>
				) : (
					<div className="space-y-2">
						{cars.map((car) => (
							<button
								key={car.vin}
								onClick={() => handleStartControl(car.vin)}
								disabled={!gamepadConnected}
								className={`w-full p-3 rounded border ${
									gamepadConnected
										? 'bg-blue-50 hover:bg-blue-100 border-blue-300'
										: 'bg-gray-100 border-gray-300 cursor-not-allowed'
								}`}>
								<div className="flex items-center justify-between">
									<span className="font-semibold">{car.name}</span>
									<span className="text-sm text-gray-600">{car.vin}</span>
								</div>
							</button>
						))}
					</div>
				)}
			</div>

			<div className="text-sm text-gray-600">
				<p>Controls:</p>
				<ul className="list-disc list-inside">
					<li>Left stick horizontal: Steering direction</li>
					<li>R2 trigger: Forward speed</li>
					<li>L2 trigger: Reverse speed</li>
				</ul>
			</div>
		</div>
	);
}
