
function Food(){
    const FoodItem = "Burger";
    return(
         <div>
            <h1>Food Component</h1>
            <ul>
                 <li>{FoodItem.toLowerCase()}</li>
                <li>Pizza</li>
                <li>Pasta</li>
                 </ul>
        </div>
        
    );
}
export default Food;