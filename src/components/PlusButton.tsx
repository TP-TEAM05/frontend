import React from 'react';
import { ReactComponent as PlusLgIcon } from 'assets/icons/plus_lg.svg';

export default function PlusButton(props: { action: () => void }) {
	return (
		<button
			type="button"
			className="primary-button p-0 aspect-square h-8 flex justify-center items-center"
			onClick={props.action}>
			<PlusLgIcon />
		</button>
	);
}
