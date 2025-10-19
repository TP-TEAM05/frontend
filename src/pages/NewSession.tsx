import React, { useState } from 'react';
import AvailableCarsTable from 'components/AvailableCarsTable';
import { SessionState } from 'state/sessionSlice';
import { useCreateSession } from 'sockets/sessions';
import { SubmitHandler, useForm } from 'react-hook-form';
import Input from 'components/Forms/FormComponents/Input';

export default function NewSession() {
	const createSession = useCreateSession();

	const [session, setSession] = useState<Partial<SessionState>>({
		name: '',
		cars: []
	});

	type Inputs = {
		name: string;
	};

	const {
		register,
		handleSubmit,
		// watch,
		formState: { errors, submitCount }
	} = useForm<Inputs>();
	const onSubmit: SubmitHandler<Inputs> = (data) =>
		createSession({ name: data.name, cars: session.cars });

	return (
		<div className="new-session max-w-xl px-2 mx-auto">
			<h1 className="text-primary text-2xl font-semibold text-center pt-8 pb-8">New Session</h1>

			<form onSubmit={handleSubmit(onSubmit)}>
				<div className="mb-6">
					<Input<Inputs>
						name="name"
						label="Session name"
						required={true}
						minLength={3}
						maxLength={255}
						register={register}
						error={errors.name}
					/>
				</div>

				<AvailableCarsTable
					selectedCars={session.cars!}
					setSelectedCars={(c) => setSession({ ...session, cars: c })}
				/>

				{session.cars?.length === 0 && submitCount > 0 && (
					<div className="text-sm text-red-600">Session must have at least one car.</div>
				)}
				{(submitCount == 0 || session.cars!.length > 0) && (
					<div className="text-sm text-red-600">&nbsp;</div>
				)}

				<div className="flex justify-center pt-8 pb-16">
					<button type="submit" className="primary-button px-10">
						Create session
					</button>
				</div>
			</form>
		</div>
	);
}
