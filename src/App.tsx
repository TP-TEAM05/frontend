import React, { Fragment } from 'react';
import { ReactComponent as Logo } from 'assets/recofiit_logo.svg';
import { Link, Route, Routes, useLocation } from 'react-router-dom';
import NewSession from 'pages/NewSession';
import LoadSession from 'pages/LoadSession';
import Home from 'pages/Home';
import Session from 'pages/Session';
import ManualControlPage from 'pages/ManualControlPage';
import { useSockets } from 'sockets/sockets';
import { Menu, Transition } from '@headlessui/react';
import Cars from 'pages/Configuration/Cars';
import Controllers from 'pages/Configuration/Controllers';
import CarConfigDetail from 'pages/Configuration/CarConfigDetail';
import ControllerConfigDetail from 'pages/Configuration/ControllerConfigDetail';

export default function App() {
	useSockets();
	const location = useLocation();

	return (
		<div className="App">
			<header className="App-header py-4 px-8 md:px-16 flex justify-between border-b border-b-neutral-300 h-14">
				<Link to={'/'}>
					<Logo />
				</Link>
				<div className="flex">
					{!location.pathname.startsWith('/session') && (
						<Menu as="div" className="relative hidden sm:inline-block text-left">
							<div>
								<Menu.Button className="inline-flex w-full justify-center font-semibold text-primary hover:text-primary-hover px-2">
									Configuration
								</Menu.Button>
							</div>

							<Transition
								as={Fragment}
								enter="transition ease-out duration-100"
								enterFrom="transform opacity-0 scale-95"
								enterTo="transform opacity-100 scale-100"
								leave="transition ease-in duration-75"
								leaveFrom="transform opacity-100 scale-100"
								leaveTo="transform opacity-0 scale-95">
								<Menu.Items className="absolute top-8 right-0 z-10 w-40 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
									<div className="py-2">
										<Menu.Item>
											<Link
												to="/configuration/cars"
												className="hover:text-primary-hover hidden sm:block px-4 py-0.5">
												Cars
											</Link>
										</Menu.Item>
										<Menu.Item>
											<Link
												to="/configuration/controllers"
												className="hover:text-primary-hover hidden sm:block px-4 py-0.5">
												Controllers
											</Link>
										</Menu.Item>
									</div>
								</Menu.Items>
							</Transition>
						</Menu>
					)}
					{location.pathname !== '/new-session' && !location.pathname.startsWith('/session') && (
						<>
							<Link
								to="/load-session"
								className="font-semibold text-primary hover:text-primary-hover hidden sm:block px-2 ml-12">
								Sessions
							</Link>
							<Link
								to="/new-session"
								className="font-semibold text-primary hover:text-primary-hover hidden sm:block px-2 ml-12">
								New Session
							</Link>
							<Link
								to="/manual-control"
								className="font-semibold text-primary hover:text-primary-hover hidden sm:block px-2 ml-12">
								Manual Control
							</Link>
						</>
					)}
				</div>
			</header>
			<Routes>
				<Route path="/" Component={Home}></Route>
				<Route path="/new-session" Component={NewSession} />
				<Route path="/load-session" Component={LoadSession} />
				<Route path="/session/:id" Component={Session} />
				<Route path="/manual-control" Component={ManualControlPage} />
				<Route path="/configuration/cars" Component={Cars} />
				<Route path="/configuration/controllers" Component={Controllers} />
				<Route path="/car/:vin" Component={CarConfigDetail} />
				<Route path="/controller/:id" Component={ControllerConfigDetail} />
			</Routes>
		</div>
	);
}
