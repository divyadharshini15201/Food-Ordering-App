import { useState } from "react";
import { Link } from "react-router-dom";

const Heading=()=>{
    const [reactBtn,setReactBtn]=useState("login");

   
    return (<div className="head-container">
        <div className="logo-container">
            <img className="logo" src="https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/aad4d0110142211.5fe4b63868daa.jpg"></img>
           
        </div>
        <div className="btn-container">
            <button className="login-logout-btn" onClick={()=>{
              reactBtn==="login"?setReactBtn("logout"):
              setReactBtn("login")
            }}>{reactBtn}</button>
        </div>
        <div className="nav-items">
            <ul className="items">
               <Link to="/"><li>Home</li></Link> 
                <Link to="/about"><li>About Us</li></Link>
                <Link to="/contact"><li>Contact Us</li></Link>
                <Link to="/grocery"><li>Grocery</li></Link>
                <li>Card</li>
            
            </ul>
        </div>
        </div>);
}
export default Heading;