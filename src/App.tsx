import React from "react";
import { ReactComponent as Logo } from "assets/recofiit_logo.svg";
import { Link, Routes, Route, useLocation } from "react-router-dom";
import NewSession from "pages/NewSession/NewSession";
import LoadSession from "pages/LoadSession/LoadSession";
import Home from "pages/Home/Home";
import Session from "pages/Session/Session";
import { useSockets } from "sockets/sockets";

export default function App() {
  useSockets();
  const location = useLocation();

  return (
    <div className="App">
      <header className="App-header py-4 px-8 md:px-16 flex justify-between border-b border-b-neutral-300 h-14">
        <Link to={"/"}>
          <Logo />
        </Link>
        {location.pathname !== "/new-session" &&
          !location.pathname.startsWith("/session") && (
            <Link
              to="/new-session"
              className="font-semibold text-primary hover:text-primary-hover hidden sm:block"
            >
              New Session
            </Link>
          )}
      </header>
      <Routes>
        <Route path="/" Component={Home}></Route>
        <Route path="/new-session" Component={NewSession} />
        <Route path="/load-session" Component={LoadSession} />
        <Route path="/session/:id" Component={Session} />
      </Routes>
    </div>
  );
}
