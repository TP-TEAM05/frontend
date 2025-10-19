import React, { useEffect, useState } from 'react';
import { FieldError, FieldValues, Path, UseFormRegister } from 'react-hook-form';
import { ValidationRule } from 'react-hook-form/dist/types/validator';
import { useSelector } from 'react-redux';
import { RootState } from 'state/store';
import { useListFirmware } from 'sockets/firmwares';

export default function FirmwareSelect<T extends FieldValues>(props: {
	inputId?: string;
	name: string;
	customClass?: string;
	label: string;
	register: UseFormRegister<T>;
	error?: FieldError;
	defaultValue?: number | null;
	required: boolean;
	pattern?: ValidationRule<RegExp>;
	patternDescription?: string;
}) {
	const inputId = props.inputId ?? props.name;
	const socketOpen = useSelector((state: RootState) => state.socketOpen.open);

	const listFirmware = useListFirmware();
	useEffect(
		function () {
			listFirmware();
		},
		[socketOpen]
	);

	const firmwares = useSelector((state: RootState) => state.firmwares.firmwares);

	const [selectedOption, setSelectedOption] = useState(props.defaultValue ?? '0');

	return (
		<>
			<div
				className={
					(props.customClass
						? props.customClass
						: 'rounded-md px-3 pt-2.5 pb-1.5 mt-2 shadow-sm ring-1 ring-inset ring-gray-300 bg-white focus-within:ring-1 focus-within:ring-primary') +
					(props.error ? ' ring-red-600 focus-within:ring-red-600' : '')
				}>
				<label htmlFor={inputId} className="block text-xs text-gray-900">
					{props.label}
				</label>
				<select
					{...props.register(props.name as Path<T>, {
						required: props.required,
						pattern: props.pattern
					})}
					value={selectedOption}
					onChange={(e) => setSelectedOption(e.target.value)}
					id={inputId}
					className="block w-full border-0 p-0 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6">
					<option value={'0'}>Add new</option>
					{firmwares.map((f) => (
						<option key={f.id} value={f.id}>
							{f.version + ' ' + f.description}
						</option>
					))}
				</select>
			</div>

			{selectedOption === '0' && (
				<div className="flex items-start">
					<div className="rounded-md px-3 pt-1.5 pb-0.5 mt-2 shadow-sm ring-1 ring-inset ring-gray-300 bg-white focus-within:ring-1 focus-within:ring-primary w-1/4">
						<label className="block text-xs text-gray-700">Version</label>
						<input
							{...props.register('firmware_version' as Path<T>, {
								required: false
							})}
							type="text"
							name="firmware_version"
							className="block w-full border-0 p-0 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
						/>
					</div>
					<div className="rounded-md ml-2 px-3 pt-1.5 pb-0.5 mt-2 shadow-sm ring-1 ring-inset ring-gray-300 bg-white focus-within:ring-1 focus-within:ring-primary w-3/4">
						<label className="block text-xs text-gray-700">Description</label>
						<input
							{...props.register('firmware_description' as Path<T>, {
								required: false
							})}
							type="text"
							name="firmware_description"
							className="block w-full border-0 p-0 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
						/>
					</div>
				</div>
			)}

			{!props.error && <div className="text-sm">&nbsp;</div>}
			{props.error && props.error.type == 'required' && (
				<div className="text-sm text-red-600">{props.label} is required.</div>
			)}
		</>
	);
}

FirmwareSelect.defaultProps = {
	required: false
};
