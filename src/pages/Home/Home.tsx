import "./Home.css";
import React from "react";
import {ReactComponent as RacingCar} from "assets/racing_car.svg";
import {Link} from "react-router-dom";

function Home() {
    return (
        <div id="container-home" className="container mx-auto flex flex-col items-center justify-center pt-80">
            <RacingCar style={{'fill': '#00ACD2'}}/>
            <Link to={"/new-session"} className="button primary-button mb-3 w-56">Create a new session</Link>
            <Link to={"/load-session"} className="button secondary-button w-56">Load an existing session</Link>
        </div>
    );
}

export default Home;
