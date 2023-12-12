import React from 'react';

export default function Input(props: {
	inputId?: string;
	type?: string;
	name: string;
	value: string;
	setValue: (val: string) => void;
	customClass?: string;
	maxLength?: number;
	label: string;
}) {
	const type = props.type ?? 'text';
	const inputId = props.inputId ?? props.name;

	return (
		<div
			className={
				props.customClass
					? props.customClass
					: 'rounded-md px-3 pt-2.5 pb-1.5 mt-4 shadow-sm ring-1 ring-inset ring-gray-300 bg-white focus-within:ring-1 focus-within:ring-primary'
			}>
			<label htmlFor={inputId} className="block text-xs text-gray-900">
				{props.label}
			</label>
			<input
				type={type}
				name={props.name}
				id={inputId}
				value={props.value}
				maxLength={props.maxLength}
				className="block w-full border-0 p-0 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
			/>
		</div>
	);
}
