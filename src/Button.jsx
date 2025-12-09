//import React, { useState } from "react";
function Button(){

    const styles={
        height: "50px",
        width: "100px",
        padding: "10px 20px",
        fontSize: "16px",
        backgroundColor: "lightgreen",
        border: "none",
        borderRadius: "5px",
        cursor: "pointer"

    };
 //onclick event handler to change the button text when clicked
 //        we can reponse by callback function or inline function   
    //const handleClick = (e)=> e.target.textContent = "You clicked me!";
    function handleClick(e){
        e.target.textContent = "You clicked me!";
    }
    return(
        <button style={styles}
        //onClick={(e)=>handleClick(e)}
            onClick={handleClick}
        >Click Me</button>
    )
}
export default Button;