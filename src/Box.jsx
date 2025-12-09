//import random from Math;
import { useState } from "react";
import profil from './assets/kalpeshpic.jpg';
function Box(){
     const [color, setcolor]= useState("lightblue");
     function handleEnter(){
        const changecolor = `rgb(
        ${Math.random() * 255},
        ${Math.random() * 255},
        ${Math.random() * 255}
        )`;
        setcolor(changecolor);
    }

    return(
    <div className="card"
         style={{backgroundColor: color}} 
         onMouseEnter={handleEnter}>
         <img src={profil} alt="Card Img"/>   
        <h1 className="h1-style">Hover me to change my color.</h1>
            
        </div>
    )
}
export default Box;