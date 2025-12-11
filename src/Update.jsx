
//update Function :- A function as an argument to setstate() usually ex. setvariable((prev)=>{return prev+1})
//                 This function receives the previous state as its argument and returns the new state value.

// Onchange event :- An event that occurs when the value of an element has been changed.

import { useState } from "react";

function Update(){
    const [Count,setCount]= useState(0);
    function increment(){
        setCount( C=> C+1)
        setCount( C=> C+1)
        setCount( C=> C+1)
    }
    function dencrement(){
        setCount( C=> C-1)
         setCount( C=> C-1)
          setCount( C=> C-1)
    }
    function rest(){
        setCount(0)
    }

// Update sate of an object using previous state

    const [car, setCar]= useState({
        brand:"Ford",
        model:"Mustang",
        year:1964,
        color:"red"
    });
    function handleBrandChange(event){
        setCar(c =>({...c, brand : event.target.value}));
    }
    function handleModelChange(event){
        setCar(c =>({...c, model : event.target.value}));
    }
    function handleYearChange(event){
        setCar(c =>({...c, year : event.target.value}));
    }
    function handleColorChange(event){
        setCar(c =>({...c, color : event.target.value}));
    }

    //update the array in react using previous state
    // const [items, setItems]= useState([1,2,3,4,5]);
    // function addItem(){
    //     setItems( prevItems => [...prevItems, prevItems.length +1]);
    // }
    const [foods, setFoods]= useState(["Pizza", "Burger", "Pasta"]);
    function handleAddFood(){
        const newFood=document.getElementById("foodInput").value;

        setFoods(prevFoods => [...prevFoods, newFood]);

    }
    function handleDeleteFood(){
        setFoods(prevFoods => prevFoods.slice(0, -1));

    }


    return(
        <div>
            <h1>Count :- {Count}</h1>
            <button onClick={increment}>
                Increment
            </button>
            <button onClick={dencrement}>
                Dencrement
            </button>
            <button onClick={rest}>
                Rest
            </button>
            <div>
                <p>Your Fevourite Car is:- {car.brand} {car.model} {car.color} {car.year}</p>
                <input type="text" placeholder="Enter Brand" onChange={handleBrandChange}/>
                <input type="text" placeholder="Enter Model" onChange={handleModelChange}/>
                <input type="text" placeholder="Enter Color" onChange={handleColorChange}/>
                <input type="text" placeholder="Enter Year" onChange={handleYearChange}/>
            
            </div>

            <div>
                <h1>Food List</h1>
                <ul>
                    {foods.map((food, index) => (
                        <li key={index}>{food}</li>
                    ))}
                </ul>
                <input type="text" id="foodInput" placeholder="Enter Food Item"/>
                <button onClick={handleAddFood}>Add Food</button>
                <button onClick={handleDeleteFood}>Delete Food</button>
            </div>
        </div>

        
    )
}
export default Update;