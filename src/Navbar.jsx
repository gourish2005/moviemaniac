import React from "react";
import "./style.css"
import fire from  './assets/fire.png'
import star from  './assets/star.png'
import party from  './assets/partying-face.png'
import pgstar from  './assets/glowing-star.png'
function Navbar(){
    return(
       <div className="navbar">
        <h1>MovieManiac</h1>
        <div className="navbar_links">
            <a href="">Popular <img src={fire} alt="fire_emoji" className="navbar_emoji" /></a>
              <a href="">Top Rated <img src={star} alt="star_emoji" className="navbar_emoji" /></a>
                <a href="">Upcoming <img src={party} alt="party emoji" className="navbar_emoji" /></a>
        </div>
       </div>
    )

}
export default Navbar;