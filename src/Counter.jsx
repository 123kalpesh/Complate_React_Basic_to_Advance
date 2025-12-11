import React,{useState} from "react";
function Counter(){

    const [incre,setIncre] = useState(0)
    const increment = ()=>
    {
        setIncre(incre + 1);
    }
    const dicrement = ()=>
    {
        setIncre(incre - 1);
    }

    const reset = ()=>
    {
        setIncre(0);
    }
    return (
        <div>
            <p>
                {incre}
            </p>
            <button onClick={increment}>increment</button>
            <button onClick={dicrement}>dicrement</button>
            <button onClick={reset}>reset</button>
        </div>
    )

}
export default  Counter;