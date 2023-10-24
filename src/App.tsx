import React from "react";
import "./App.css";
import {ReactComponent as Logo} from "./assets/recofiit_logo.svg";
import {ReactComponent as RacingCarBlue} from "./assets/racing_car_blue.svg";

function App() {
  return (
    <div className="App">
      <header className="App-header px-4 md:px-16 flex justify-between">
        <a href="/"><Logo/></a>
        <a href="#" className="font-semibold">New Session</a>
      </header>
      <div id="container-home" className="container mx-auto flex flex-col items-center justify-center pt-80">
        <RacingCarBlue/>
        <a href="#" className="button primary-button mb-3 w-56">Start a new session</a>
        <a href="#" className="button secondary-button w-56">Load an existing session</a>
      </div>
    </div>
  );
}

export default App;
