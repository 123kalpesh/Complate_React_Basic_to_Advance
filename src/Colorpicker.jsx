
import React,{useState} from "react";
function Colorpicker() {
    const [color,setColor]= useState(" ");
    function handlecolorchange(event){
        setColor(event.target.value);
    }

    return(<div>
        <h1>Color Picker</h1>
        <div style ={{backgroundColor:color, width:"200px", height:"200px", border:"1px solid black" }} className="Color-picker" > 
        Selected Color : {color}
        </div>
        <>Select Color</>
        <input type="color" value={color} onChange={handlecolorchange}/>

    </div>)

}
export default Colorpicker;