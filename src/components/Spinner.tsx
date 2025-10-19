import React from 'react';
import { ReactComponent as SpinnerIcon } from 'assets/icons/spinner.svg';

export default function Spinner() {
	return (
		<div role="status" className="my-4 flex justify-center">
			<SpinnerIcon />
			<span className="sr-only">Loading...</span>
		</div>
	);
}
