import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ReactComponent as ArrowLeftIcon } from 'assets/icons/arrow_left.svg';

export default function BackButton(props: { backTo: string }) {
	const navigate = useNavigate();

	const goBack = () => {
		if (window.history.length > 1) {
			window.history.back();
		} else {
			navigate(props.backTo);
		}
	};

	return (
		<button onClick={goBack} className="text-white">
			<ArrowLeftIcon />
		</button>
	);
}
