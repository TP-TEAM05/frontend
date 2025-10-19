import React from 'react';
import { FieldError, FieldValues, Path, UseFormRegister } from 'react-hook-form';
import { ValidationRule } from 'react-hook-form/dist/types/validator';

export default function Input<T extends FieldValues>(props: {
	inputId?: string;
	type: string;
	name: string;
	customClass?: string;
	label: string;
	register: UseFormRegister<T>;
	error?: FieldError;
	defaultValue?: string;
	required: boolean;
	min?: number;
	max?: number;
	minLength?: number;
	maxLength?: number;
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
				<input
					{...props.register(props.name as Path<T>, {
						required: props.required,
						min: props.min,
						max: props.max,
						minLength: props.minLength,
						maxLength: props.maxLength,
						pattern: props.pattern
					})}
					type={props.type}
					id={inputId}
					defaultValue={props.defaultValue}
					maxLength={props.maxLength}
					className="block w-full border-0 p-0 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
				/>
			</div>
			{!props.error && <div className="text-sm">&nbsp;</div>}
			{props.error && props.error.type == 'required' && (
				<div className="text-sm text-red-600">{props.label} is required.</div>
			)}
			{props.error && props.error.type == 'min' && (
				<div className="text-sm text-red-600">
					{props.label} must be at least {props.min}.
				</div>
			)}
			{props.error && props.error.type == 'max' && (
				<div className="text-sm text-red-600">
					{props.label} must be at most {props.max}.
				</div>
			)}
			{props.error && props.error.type == 'minLength' && (
				<div className="text-sm text-red-600">
					{props.label} must be at least {props.minLength} characters long.
				</div>
			)}
			{props.error && props.error.type == 'maxLength' && (
				<div className="text-sm text-red-600">
					{props.label} must be at most {props.maxLength} characters long.
				</div>
			)}
			{props.error && props.error.type == 'maxLength' && (
				<div className="text-sm text-red-600">
					{props.label} {props.patternDescription}.
				</div>
			)}
		</>
	);
}

Input.defaultProps = {
	required: false,
	type: 'text'
};
