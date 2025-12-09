
//list of items with their calories and vegetable with their calories
//displaying them in a styled list using react jsx
//using map function to iterate over the items and vegetables array
//and display them in the list
function List(){
    const styles = {
        border: "2px solid green",
        width: "300px",
        height: "auto",
        padding: "10px",
        margin: "10px",
        borderRadius: "5px",
        backgroundColor: "#f1f8e9",
        listStyleType: "none",
        textAlign: "center",
        fontSize: "18px",
        fontFamily: "Arial, sans-serif"
    };

    const head = {
        textAlign: "center",
        color: "darkgreen"
    };
    const items = [{id :1,name :'Apple' , calories:100},
                   {id :2,name :'Toberes' , calories:150},
                   {id :3,name :'graps' , calories:10},
                   {id :4,name :'banana' , calories:80},
                   {id :5,name :'Orange' , calories:120}];

    const vegetables = [ {id: 1, name: 'Carrot', calories: 41},
                         {id: 2, name: 'Broccoli', calories: 55},
                         {id: 3, name: 'Spinach', calories: 23},
                         {id: 4, name: 'Potato', calories: 77},
                         {id: 5, name: 'Tomato', calories: 18}];


    //items.sort((a,b) => a.calories - b.calories); //sorting the items based on calories in ascending order
    //items.sort((a,b) => b.calories - a.calories); //sorting the items based on calories in descending order
    //items.sort((a,b) => a.name.localeCompare(b.name)); //sorting the items based on name in ascending order
    //items.sort((a,b) => b.name.localeCompare(a.name)); //sorting the items based on name in descending order
    //const lowCalorieItems = items.filter((item)=> item.calories <100); //filtering the items based on calories less than 100
    //const highercal= items.filter ((items)=> items.calories>100); //filtering the items based on calories greater than 100
    const listItems = items.map((items) => 
        <li key={items.id}>{items.name} :-{items.calories}</li>
    );
    const vegItems = vegetables.map((vegetables) =>
        <li key={vegetables.id}>{vegetables.name} :-{vegetables.calories}</li>
    );

    return(
        <ul style={styles}>
            <h1 style={head}>Food List</h1>
            {listItems}
            <h1 style={head}>Vegetable List</h1>
            {vegItems}
        </ul>
    );
}

export default List;