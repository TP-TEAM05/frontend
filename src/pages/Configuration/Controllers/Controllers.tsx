import React from 'react';
import PlusButton from 'components/PlusButton/PlusButton';
import ControllerConfig from 'components/Configuration/ControllerConfig/ControllerConfig';

export default function Controllers() {
	// const controllers TODO

	// type Inputs = {
	// 	carVin: string;
	// 	name: string;
	// 	type: string;
	// 	description: string;
	// };

	// const {
	// 	register,
	// 	handleSubmit,
	// 	// watch,
	// 	formState: { errors }
	// } = useForm<Inputs>();
	// const onSubmit: SubmitHandler<Inputs> = (data) => console.log('submit', data); TODO

	return (
		<div className="configuration-controllers max-w-xl px-2 mx-auto">
			<h1 className="text-primary text-2xl font-semibold text-center pt-8 pb-6">Controllers</h1>
			<div className="flex justify-end mb-4">
				<PlusButton action={() => {}} />
			</div>
			<div>
				{/*{controllers?.length === 0 && <p className="text-center py-8">No controllers available</p>}*/}
				<ControllerConfig controller={null} />
			</div>
		</div>
	);
}
