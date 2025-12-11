//hooks :- They are special functions that let you "hook into" React features.
//          e.g. useState is a hook that lets you add state to functional components.
//          useEffect is a hook that lets you perform side effects in functional components.
//         to use react features without writing a class component.
//          Hooks are prefixed with "use" to indicate that they are hooks.

//import React, { useState, useEffect } from "react"; --- IGNORE ---
import { useState } from "react";

function MyHooks(){
    let [name, setName] = useState("Guest");

    function changeName(){
        setName("Prasad");
    }

    let [age,setage]=useState(0);
    const increaseAge = ()=>{
        setage(age + 1);
    }

    let [isEmployed, setIsEmployed] = useState(false);
    const isEmployeded = ()=>{
        setIsEmployed(!isEmployed);
    }
    return(
        <div>
            <h1>Name :- {name}</h1>
            <button onClick={changeName}>Change Name</button>

            <h1>Age :- {age}</h1>
            <button onClick={increaseAge}>Increase Age</button> 

            <p> isEmployed : - {isEmployed ? "Yes" : "No"}</p>
            <button onClick={isEmployeded}>Toggle Employment Status</button>

            
        </div>
    )


}
export default MyHooks;