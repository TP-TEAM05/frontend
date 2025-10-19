import React, { Fragment } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { ReactComponent as CloseIcon } from 'assets/icons/close.svg';

export default function Modal(props: {
	children: React.ReactNode;
	modalOpen: boolean;
	setModalOpen: (open: boolean) => void;
	title: string;
}) {
	return (
		<Transition.Root show={props.modalOpen} as={Fragment}>
			<Dialog as="div" className="relative z-10" onClose={props.setModalOpen}>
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
											<div className="flex justify-between">
												<Dialog.Title
													as="h3"
													className="text-xl font-semibold leading-6 text-primary">
													{props.title}
												</Dialog.Title>
												<button
													type="button"
													className="cursor-pointer h-fit"
													onClick={() => props.setModalOpen(false)}>
													<CloseIcon />
												</button>
											</div>
											<div className="mt-3">{props.children}</div>
										</div>
									</div>
								</div>
							</Dialog.Panel>
						</Transition.Child>
					</div>
				</div>
			</Dialog>
		</Transition.Root>
	);
}
