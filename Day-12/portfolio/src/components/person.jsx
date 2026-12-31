import FarhanImg from "../assets/SELF IMAGE.jpeg";
import Course from "./course"
import react from "../assets/react.svg"
export default function Person() {
    const name = "Farhan shaikh"
    const Age = 20
    const Address = "miraj"
    return (
        <div>
            <img src={FarhanImg} width={120}/> 
            <img src={react} width={120} alt="React logo" />
            <h5>{name.toUpperCase()}</h5>
            Age: {Age}
            <br />
            Address: {Address}
            <hr />
            <Course title="MERN full stack" duration={80} fees={120000} />
            <Course title="Full stack" duration={80} fees={140000} />

        </div>
    )
}

