import React, { Fragment, useState } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { useParams } from 'react-router-dom';
import { RootState } from 'state/store';
import Input from 'components/forms/Input/Input';
import { useSelector } from 'react-redux';

export default function CarConfigDetail() {
	const { vin } = useParams();

	const car = useSelector((state: RootState) => state.cars.cars).find((c) => c.vin === vin);
	const [deleteModalOpen, setDeleteModalOpen] = useState(false);
	const [editModalOpen, setEditModalOpen] = useState(false);

	const [carName, setCarName] = useState(car === undefined ? '' : car.name);
	const [carColor, setCarColor] = useState(car === undefined ? '' : car.color);

	if (car === undefined) {
		return <div />;
	}
	return (
		<div className="CarConfigDetail max-w-xl px-2 mx-auto">
			<div className="flex justify-between items-center columns-12 mt-16">
				<div className="flex items-center">
					<div className="w-4 h-4 mr-4 rounded-full" style={{ background: car.color }}>
						&nbsp;
					</div>
					<div>
						<h1 className="text-primary text-2xl font-semibold text-left">{car.name}</h1>
						<div>{car.vin}</div>
					</div>
				</div>
				<div className="flex justify-end items-end">
					<button
						type="button"
						className="mr-2 cursor-pointer"
						onClick={() => setEditModalOpen(true)}>
						<svg
							xmlns="http://www.w3.org/2000/svg"
							width="20"
							height="20"
							fill="#2C589A"
							className="bi bi-pencil-square"
							viewBox="0 0 16 16">
							<path d="M15.502 1.94a.5.5 0 0 1 0 .706L14.459 3.69l-2-2L13.502.646a.5.5 0 0 1 .707 0l1.293 1.293zm-1.75 2.456-2-2L4.939 9.21a.5.5 0 0 0-.121.196l-.805 2.414a.25.25 0 0 0 .316.316l2.414-.805a.5.5 0 0 0 .196-.12l6.813-6.814z" />
							<path
								fillRule="evenodd"
								d="M1 13.5A1.5 1.5 0 0 0 2.5 15h11a1.5 1.5 0 0 0 1.5-1.5v-6a.5.5 0 0 0-1 0v6a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5v-11a.5.5 0 0 1 .5-.5H9a.5.5 0 0 0 0-1H2.5A1.5 1.5 0 0 0 1 2.5z"
							/>
						</svg>
					</button>
					<button type="button" className="cursor-pointer" onClick={() => setDeleteModalOpen(true)}>
						<svg
							xmlns="http://www.w3.org/2000/svg"
							width="20"
							height="20"
							fill="#dc2626"
							className="bi bi-trash3"
							viewBox="0 0 16 16">
							<path d="M6.5 1h3a.5.5 0 0 1 .5.5v1H6v-1a.5.5 0 0 1 .5-.5M11 2.5v-1A1.5 1.5 0 0 0 9.5 0h-3A1.5 1.5 0 0 0 5 1.5v1H2.506a.58.58 0 0 0-.01 0H1.5a.5.5 0 0 0 0 1h.538l.853 10.66A2 2 0 0 0 4.885 16h6.23a2 2 0 0 0 1.994-1.84l.853-10.66h.538a.5.5 0 0 0 0-1h-.995a.59.59 0 0 0-.01 0zm1.958 1-.846 10.58a1 1 0 0 1-.997.92h-6.23a1 1 0 0 1-.997-.92L3.042 3.5zm-7.487 1a.5.5 0 0 1 .528.47l.5 8.5a.5.5 0 0 1-.998.06L5 5.03a.5.5 0 0 1 .47-.53Zm5.058 0a.5.5 0 0 1 .47.53l-.5 8.5a.5.5 0 1 1-.998-.06l.5-8.5a.5.5 0 0 1 .528-.47ZM8 4.5a.5.5 0 0 1 .5.5v8.5a.5.5 0 0 1-1 0V5a.5.5 0 0 1 .5-.5" />
						</svg>
					</button>
				</div>
			</div>

			<Transition.Root show={editModalOpen} as={Fragment}>
				<Dialog as="div" className="relative z-10" onClose={setEditModalOpen}>
					<Transition.Child
						as={Fragment}
						enter="ease-out duration-300"
						enterFrom="opacity-0"
						enterTo="opacity-100"
						leave="ease-in duration-200"
						leaveFrom="opacity-100"
						leaveTo="opacity-0">
						<div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" />
					</Transition.Child>
					<div className="fixed inset-0 z-10 w-screen overflow-y-auto">
						<div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
							<Transition.Child
								as={Fragment}
								enter="ease-out duration-300"
								enterFrom="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
								enterTo="opacity-100 translate-y-0 sm:scale-100"
								leave="ease-in duration-200"
								leaveFrom="opacity-100 translate-y-0 sm:scale-100"
								leaveTo="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95">
								<Dialog.Panel className="relative transform overflow-hidden rounded-lg bg-white text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-lg">
									<div className="bg-white p-6">
										<div className="sm:flex sm:items-start">
											<div className="text-left w-full">
												<Dialog.Title
													as="h3"
													className="text-xl font-semibold leading-6 text-primary">
													Edit Car
												</Dialog.Title>
												<div className="mt-3">
													<form action="#">
														<Input
															type="text"
															name="car-name"
															label="Name"
															value={carName}
															setValue={setCarName}
														/>
														<Input
															type="color"
															name="car-color"
															label="Color"
															value={carColor}
															setValue={setCarColor}
														/>
													</form>
												</div>
											</div>
										</div>
									</div>
									<div className="flex justify-end p-6">
										<button
											type="button"
											className="w-36 button primary-button"
											onClick={() => setEditModalOpen(false)}>
											Save
										</button>
									</div>
								</Dialog.Panel>
							</Transition.Child>
						</div>
					</div>
				</Dialog>
			</Transition.Root>

			<Transition.Root show={deleteModalOpen} as={Fragment}>
				<Dialog as="div" className="relative z-10" onClose={setDeleteModalOpen}>
					<Transition.Child
						as={Fragment}
						enter="ease-out duration-300"
						enterFrom="opacity-0"
						enterTo="opacity-100"
						leave="ease-in duration-200"
						leaveFrom="opacity-100"
						leaveTo="opacity-0">
						<div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" />
					</Transition.Child>
					<div className="fixed inset-0 z-10 w-screen overflow-y-auto">
						<div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
							<Transition.Child
								as={Fragment}
								enter="ease-out duration-300"
								enterFrom="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
								enterTo="opacity-100 translate-y-0 sm:scale-100"
								leave="ease-in duration-200"
								leaveFrom="opacity-100 translate-y-0 sm:scale-100"
								leaveTo="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95">
								<Dialog.Panel className="relative transform overflow-hidden rounded-lg bg-white text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-lg">
									<div className="bg-white p-6">
										<div className="sm:flex sm:items-start">
											<div className="text-left">
												<Dialog.Title
													as="h3"
													className="text-xl font-semibold leading-6 text-primary">
													Delete Car
												</Dialog.Title>
												<div className="mt-3">
													<p>Are you sure you want to delete {carName}?</p>
												</div>
											</div>
										</div>
									</div>
									<div className="flex flex-row-reverse px-6 pt-3 pb-6">
										<button
											type="button"
											className="w-36 button danger-button"
											onClick={() => setDeleteModalOpen(false)}>
											Delete
										</button>
										<button
											type="button"
											className="w-36 mr-4 button secondary-button"
											onClick={() => setDeleteModalOpen(false)}>
											Cancel
										</button>
									</div>
								</Dialog.Panel>
							</Transition.Child>
						</div>
					</div>
				</Dialog>
			</Transition.Root>
		</div>
	);
}
