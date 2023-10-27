import "./Home.css";
import React from "react";
import {ReactComponent as RacingCarBlue} from "../../assets/racing_car_blue.svg";
import {Link} from "react-router-dom";
import Test from "../../components/Test/Test";

function Home() {
    return (
        <div id="container-home" className="container mx-auto flex flex-col items-center justify-center pt-80">
            <RacingCarBlue/>
            <Link to={"/new-session"} className="button primary-button mb-3 w-56">Start a new session</Link>
            <Link to={"/load-session"} className="button secondary-button w-56">Load an existing session</Link>

            <Test/>
        </div>
    );
}

export default Home;
