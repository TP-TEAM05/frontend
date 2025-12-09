// import { useEffect, useRef, useState } from 'react';

// export interface GamepadState {
// 	connected: boolean;
// 	index: number | null;
// 	id: string | null;
// 	axes: number[];
// 	buttons: boolean[];
// }

// export interface GamepadControls {
// 	direction: number; // -1 to 1 (left to right)
// 	speed: number; // -1 to 1 (reverse to forward)
// }

// const DEADZONE = 0.15;

// /**
//  * Custom hook for handling gamepad input (DualShock 4 compatible)
//  * Maps gamepad inputs to car controls (direction and speed)
//  */
// export function useGamepad(): [GamepadState, GamepadControls] {
// 	const [gamepadState, setGamepadState] = useState<GamepadState>({
// 		connected: false,
// 		index: null,
// 		id: null,
// 		axes: [],
// 		buttons: []
// 	});

// 	const animationFrameRef = useRef<number | null>(null);

// 	const applyDeadzone = (value: number): number => {
// 		return Math.abs(value) < DEADZONE ? 0 : value;
// 	};

// 	const pollGamepad = () => {
// 		const gamepads = navigator.getGamepads();
// 		const gamepad = gamepads[gamepadState.index ?? 0];

// 		if (gamepad) {
// 			const axes = Array.from(gamepad.axes).map(applyDeadzone);
// 			console.log("AXES:", axes);
// 			const buttons = gamepad.buttons.map((button) => button.pressed);

// 			setGamepadState({
// 				connected: true,
// 				index: gamepad.index,
// 				id: gamepad.id,
// 				axes,
// 				buttons
// 			});
// 		}

// 		animationFrameRef.current = requestAnimationFrame(pollGamepad);
// 	};

// 	useEffect(() => {
// 		const handleGamepadConnected = (e: GamepadEvent) => {
// 			console.log('Gamepad connected:', e.gamepad.id);
// 			setGamepadState({
// 				connected: true,
// 				index: e.gamepad.index,
// 				id: e.gamepad.id,
// 				axes: [],
// 				buttons: []
// 			});
// 		};

// 		const handleGamepadDisconnected = (e: GamepadEvent) => {
// 			console.log('Gamepad disconnected:', e.gamepad.id);
// 			setGamepadState({
// 				connected: false,
// 				index: null,
// 				id: null,
// 				axes: [],
// 				buttons: []
// 			});
// 		};

// 		window.addEventListener('gamepadconnected', handleGamepadConnected);
// 		window.addEventListener('gamepaddisconnected', handleGamepadDisconnected);

// 		// // Start polling if gamepad is already connected
// 		// if (gamepadState.connected) {
// 		// 	animationFrameRef.current = requestAnimationFrame(pollGamepad);
// 		// }
// 		animationFrameRef.current = requestAnimationFrame(pollGamepad);

// 		return () => {
// 			window.removeEventListener('gamepadconnected', handleGamepadConnected);
// 			window.removeEventListener('gamepaddisconnected', handleGamepadDisconnected);
// 			if (animationFrameRef.current) {
// 				cancelAnimationFrame(animationFrameRef.current);
// 			}
// 		};
// 	}, [gamepadState.connected]);

// 	// Map gamepad inputs to car controls
// 	const controls: GamepadControls = {
// 		// Left stick horizontal (axis 0) for steering direction
// 		direction: gamepadState.axes[0] ?? 0,
// 		// DualShock 4 mapping on Windows
// 		speed:
// 			gamepadState.axes.length > 4
// 				? (gamepadState.axes[4] ?? 0) - (gamepadState.axes[3] ?? 0)
// 				: 0
// 	};

// 	return [gamepadState, controls];
// }

// import { useEffect, useRef, useState } from 'react';

// export interface GamepadState {
//     connected: boolean;
//     id: string | null;
//     axes: number[];
//     buttons: boolean[];
// 	direction: number;
//     speed: number;
// }

// export interface GamepadControls {
//     direction: number; // -1 to 1
//     speed: number;     // -1 to 1
// }

// const DEADZONE = 0.15;

// const applyDeadzone = (v: number) => (Math.abs(v) < DEADZONE ? 0 : v);

// export function useGamepad(): [GamepadState, GamepadControls] {
//     const [state, setState] = useState<GamepadState>({
//         connected: false,
//         id: null,
//         axes: [],
//         buttons: [],
// 		direction: 0,
// 		speed: 0
//     });

//     const animationRef = useRef<number | null>(null);

//     useEffect(() => {
//         let running = true;

//         const loop = () => {
//             if (!running) return;

//             let direction = 0;
//             let speed = 0;
//             let id: string | null = null;
//             let axes: number[] = [];
//             let buttons: boolean[] = [];

//             // 1️⃣ --- JSXINPUT FIRST (DualShock 4 with TRUE analog triggers) ---
//             if (window.JSXInput) {
//                 const pads = window.JSXInput.getGamepads();
//                 const pad = pads.find((p: any) => p.connected);

//                 if (pad) {
//                     id = pad.id;

//                     // DS4 sticks
//                     direction = applyDeadzone(pad.axes.leftX);
//                     const leftY = applyDeadzone(pad.axes.leftY);

//                     // DS4 analog triggers (0 → 1)
//                     const l2 = pad.buttons.l2?.value ?? 0;
//                     const r2 = pad.buttons.r2?.value ?? 0;

//                     speed = r2 - l2;

//                     axes = [
//                         pad.axes.leftX,
//                         pad.axes.leftY,
//                         pad.axes.rightX,
//                         pad.axes.rightY
//                     ];

//                     buttons = pad.buttons.map((b: any) => b.pressed);

//                     setState({
//                         connected: true,
//                         id,
//                         axes,
//                         buttons,
// 						direction,
// 						speed
//                     });

//                     animationRef.current = requestAnimationFrame(loop);
//                     return;
//                 }
//             }

//             // 2️⃣ --- XBOX / XINPUT via native Gamepad API ---
//             const gpads = navigator.getGamepads ? navigator.getGamepads() : [];
//             const xbox = Array.from(gpads).find(
//                 gp => gp && gp.id && (gp.id.includes("Xbox") || gp.id.includes("XInput"))
//             );

//             if (xbox) {
//                 id = xbox.id;
//                 axes = Array.from(xbox.axes).map(applyDeadzone);
//                 buttons = xbox.buttons.map(b => b.pressed);

//                 // Xbox trigger axes
//                 const lt = xbox.axes[2] ?? 0;
//                 const rt = xbox.axes[5] ?? 0;

//                 direction = axes[0] ?? 0;
//                 speed = rt - lt;

//                 setState({
//                     connected: true,
//                     id,
//                     axes,
//                     buttons,
// 					direction,
// 					speed
//                 });

//                 animationRef.current = requestAnimationFrame(loop);
//                 return;
//             }

//             // 3️⃣ --- FALLBACK: Native Gamepad API for anything else ---
//             const any = Array.from(gpads).find(gp => gp && gp.connected);

//             if (any) {
//                 id = any.id;
//                 axes = Array.from(any.axes).map(applyDeadzone);
//                 buttons = any.buttons.map(b => b.pressed);

//                 // Fallback: DS4 HID digital triggers
//                 const l2Btn = buttons[6] ? 1 : 0;
//                 const r2Btn = buttons[7] ? 1 : 0;

//                 direction = axes[0] ?? 0;
//                 speed = r2Btn - l2Btn;

//                 setState({
//                     connected: true,
//                     id,
//                     axes,
//                     buttons,
// 					direction,
// 					speed
//                 });

//                 animationRef.current = requestAnimationFrame(loop);
//                 return;
//             }

//             // 4️⃣ --- NO CONTROLLER ---
//             setState({
//                 connected: false,
//                 id: null,
//                 axes: [],
//                 buttons: [],
// 				direction: 0,
// 				speed: 0
//             });

//             animationRef.current = requestAnimationFrame(loop);
//         };

//         animationRef.current = requestAnimationFrame(loop);

//         return () => {
//             running = false;
//             if (animationRef.current) cancelAnimationFrame(animationRef.current);
//         };
//     }, []);

//     // Expose FINAL controls to UI
//     const controls: GamepadControls = {
//         direction: state.axes[0] ?? 0,
//         speed: 0
//     };

//     // // DS4 (via JSXInput)
//     // if (state.id?.includes("DualShock") || state.id?.includes("Wireless Controller")) {
//     //     // Speed already computed in loop
//     //     controls.speed =
//     //         state.buttons?.l2 || state.buttons?.r2
//     //             ? (state.buttons.r2?.value ?? 0) - (state.buttons.l2?.value ?? 0)
//     //             : 0;
//     // }

//     // Xbox / XInput
//     if (state.id?.includes("Xbox") || state.id?.includes("XInput")) {
//         controls.speed = (state.axes[5] ?? 0) - (state.axes[2] ?? 0);
//     }

//     // Generic fallback
//     if (!controls.speed && state.buttons.length > 0) {
//         const l2 = state.buttons[6] ? 1 : 0;
//         const r2 = state.buttons[7] ? 1 : 0;
//         controls.speed = r2 - l2;
//     }

//     return [state, controls];
// }

// import { useEffect, useRef, useState } from "react";

// export interface GamepadState {
//     connected: boolean;
//     id: string | null;
//     axes: number[];
//     buttons: number[]; // store values, not booleans
//     direction: number;
//     speed: number;
// }

// export interface GamepadControls {
//     direction: number; // -1..1
//     speed: number;     // -1..1
// }

// const DEADZONE = 0.15;
// const dz = (v: number) => (Math.abs(v) < DEADZONE ? 0 : v);

// export function useGamepad(): [GamepadState, GamepadControls] {
//     const [state, setState] = useState<GamepadState>({
//         connected: false,
//         id: null,
//         axes: [],
//         buttons: [],
//         direction: 0,
//         speed: 0,
//     });

//     const frame = useRef<number | null>(null);

//     useEffect(() => {
//         let running = true;

//         const readGamepad = () => {
//             if (!running) return;

//             const pads = navigator.getGamepads
//                 ? navigator.getGamepads()
//                 : [];

//             const gp = Array.from(pads).find((p) => p && p.connected);

//             if (gp) {
//                 const id = gp.id;

//                 // Axes with deadzone
//                 const axes = Array.from(gp.axes).map(dz);

//                 // Buttons stored as ANALOG values (the key fix)
//                 const buttons = gp.buttons.map((b) => b.value);

//                 // ----- DIRECTION -----
//                 const direction = axes[0] ?? 0;

//                 // ----- SPEED -----
//                 let speed = 0;

//                 // 1️⃣ DS4 ANALOG TRIGGERS (buttons[6], buttons[7])
//                 const l2 = buttons[6] ?? 0;
//                 const r2 = buttons[7] ?? 0;

//                 if (l2 !== 0 || r2 !== 0) {
//                     speed = r2 - l2;
//                 } else {
//                     // 2️⃣ XINPUT ANALOG TRIGGERS (axes 2 & 5)
//                     const lt = axes[2] ?? 0;
//                     const rt = axes[5] ?? 0;

//                     if (lt !== 0 || rt !== 0) {
//                         speed = rt - lt;
//                     }
//                 }

//                 // 3️⃣ FALLBACK: digital triggers if analog unavailable
//                 if (speed === 0) {
//                     const l2dig = gp.buttons[6]?.pressed ? 1 : 0;
//                     const r2dig = gp.buttons[7]?.pressed ? 1 : 0;
//                     speed = r2dig - l2dig;
//                 }

//                 setState({
//                     connected: true,
//                     id,
//                     axes,
//                     buttons,
//                     direction,
//                     speed,
//                 });
//             } else {
//                 setState({
//                     connected: false,
//                     id: null,
//                     axes: [],
//                     buttons: [],
//                     direction: 0,
//                     speed: 0,
//                 });
//             }

//             frame.current = requestAnimationFrame(readGamepad);
//         };

//         frame.current = requestAnimationFrame(readGamepad);

//         return () => {
//             running = false;
//             if (frame.current) cancelAnimationFrame(frame.current);
//         };
//     }, []);

//     const controls: GamepadControls = {
//         direction: state.direction,
//         speed: state.speed,
//     };

//     return [state, controls];
// }


import { useEffect, useRef, useState } from "react";

export interface GamepadState {
    connected: boolean;
    id: string | null;
    direction: number;
    speed: number;
}

export interface GamepadControls {
    direction: number;
    speed: number;
}

const DEADZONE = 0.15;
const applyDZ = (v: number) => (Math.abs(v) < DEADZONE ? 0 : v);

export function useGamepad(): [GamepadState, GamepadControls] {
    const [state, setState] = useState<GamepadState>({
        connected: false,
        id: null,
        direction: 0,
        speed: 0
    });

    const frame = useRef<number | null>(null);
    const lastUpdate = useRef<number>(0);

    useEffect(() => {
        let running = true;

        const poll = () => {
            if (!running) return;

            const pads = navigator.getGamepads?.() ?? [];
            const gp = Array.from(pads).find(p => p && p.connected);

            const now = performance.now();
            const shouldUpdate = now - lastUpdate.current > 100; // 10Hz

            if (gp && shouldUpdate) {
                lastUpdate.current = now;

                const axes = gp.axes.map(applyDZ);
                const buttons = gp.buttons.map(b => b.value);

                // sticks
                const direction = axes[0] ?? 0;

                // triggers
                let speed = 0;
                const L2 = buttons[6] ?? 0;
                const R2 = buttons[7] ?? 0;
                speed = R2 - L2;

                setState({
                    connected: true,
                    id: gp.id,
                    direction,
                    speed
                });
            }

            frame.current = requestAnimationFrame(poll);
        };

        frame.current = requestAnimationFrame(poll);

        return () => {
            running = false;
            if (frame.current) cancelAnimationFrame(frame.current);
        };
    }, []);

    return [state, state];
}