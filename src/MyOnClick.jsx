
import { useState } from "react";
// onchange = event handler used primarily with input elements to capture user input in real-time.
//              ex <input> <textarea> <select> <radio> <select> etc
//            It triggers a function whenever the value of the input element changes, allowing
//               developers to respond to user interactions immediately.
function MyOnClick (){
    const [name,setName] =useState();
    const [Count,setCount]=useState();
    const [camment,setCamment]= useState();
    const [payment, setPay]=useState();
    const [shipping, setShipping]=useState(" ");

    function handleNameChange(event){
    setName(event.target.value);
    }
   function handleCountChange(event){
    setCount(event.target.value)
   }
   function handleCammentChange(event){
    setCamment(event.target.value)
   }
   function handleSelectChange(event){
    setPay(event.target.value)
   }
   function handleShippingChange(event){
    setShipping(event.target.value)
   }
  
    return (

        <div>
            <input value={name} onChange={handleNameChange}></input>
            <p>
                Name :- {name}
            </p>

            <input value={Count} onChange={handleCountChange} type="number"></input>
            <p>
                Quantity :-{Count}
            </p>

            <textarea value={camment} onChange={handleCammentChange}></textarea>
            <p>
                Comment :- {camment}
            </p>

            <select value={payment} onChange={handleSelectChange}>
                <option value="">
                    select option
                </option>
                <option value="UPI">
                    UPI
                </option>
                <option value="UPI">
                    UPI
                </option>
                <option value="UPI">
                    UPI
                </option>

            </select>
            <p>Paymant :- {payment}</p>


            <label>
                <input type="radio" value="Shipping"
                 checked={shipping === "Shipping"} 
                 onChange={handleShippingChange}/>
                pick up
                

            </label>

            <label>
                <input type="radio" value="delever" 
                checked={shipping === "delever"} 
                onChange={handleShippingChange}/>
                Reach
                
            </label>
            <p>Shipping : {shipping}</p>
        </div>
    );
}

export default MyOnClick;