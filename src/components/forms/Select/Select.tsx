import React from 'react';
import { FieldError, FieldValues, Path, UseFormRegister } from 'react-hook-form';
import { ValidationRule } from 'react-hook-form/dist/types/validator';

export default function Select<T extends FieldValues>(props: {
	inputId?: string;
	name: string;
	options: { optionValue: string | number; optionLabel: string }[];
	customClass?: string;
	label: string;
	register: UseFormRegister<T>;
	error?: FieldError;
	defaultValue?: string | number;
	required: boolean;
	pattern?: ValidationRule<RegExp>;
	patternDescription?: string;
}) {
	const inputId = props.inputId ?? props.name;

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
					id={inputId}
					defaultValue={props.defaultValue}
					className="block w-full border-0 p-0 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6">
					{!props.required && (
						<option className="py-2 px-4" value="" selected={props.defaultValue === undefined}>
							None
						</option>
					)}
					{props.options.map((o) => (
						<option className="py-2 px-4" key={o.optionValue} value={o.optionValue}>
							{o.optionLabel}
						</option>
					))}
				</select>
			</div>
			{!props.error && <div className="text-sm">&nbsp;</div>}
			{props.error && props.error.type == 'required' && (
				<div className="text-sm text-red-600">{props.label} is required.</div>
			)}
		</>
	);
}

Select.defaultProps = {
	required: false
};
