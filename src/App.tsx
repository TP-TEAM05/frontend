import React from "react";
import "./App.css";
import {ReactComponent as Logo} from "./assets/recofiit_logo.svg";
import {Link, Routes, Route} from "react-router-dom";
import NewSession from "./NewSession";
import LoadSession from "./LoadSession";
import Home from "./Home";

function App() {
  return (
    <div className="App">
      <header className="App-header px-4 md:px-16 flex justify-between">
        <Link to={"/"}><Logo/></Link>
        <Link to="/new-session" className="font-semibold">New Session</Link>
      </header>
      <Routes>
        <Route path="/" Component={Home}></Route>
        <Route path="/new-session" Component={NewSession} />
        <Route path="/load-session" Component={LoadSession} />
      </Routes>
    </div>
  );
}

export default App;
