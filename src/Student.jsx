
// Props Explain :- external information that is passed to a component
// Props are used to pass data from one component to another
// Props are read-only
// Props are immutable
// Props are passed to the component in the form of an object
// Props can be used to customize the component
// Props can be used to make the component reusable
//parent to child communication using props


// PropsTypes :- to validate the props passed to a component
// it helps to ensure that the props passed to a component are of the correct type
// it helps to catch errors early in the development process
// it helps to improve the readability of the code
// it helps to document the component's API

//import PropTypes from 'prop-types';

function Student(props){
    const styles = {
        border: "2px solid black",
        width: "200px",
        hight: "150px",
        padding: "10px",
        margin: "10px",
        borderRadius: "5px",
        backgroundColor: "#f0f0f0"
    };

    return(
        <div style={styles}>
            <h1>Student Component</h1>
            <p>Name: {props.name}</p>
            <p>Age: {props.age}</p>
            <p>Grade: {props.grade}</p>
        </div>
    ); 


}
// Student.propTypes = {
//     name: PropTypes.string,
//     age: PropTypes.number,
//     grade: PropTypes.number,
// };

Student.defaultProps = {
    name: "King",
    age: 18,
    grade: 9.0
};
export default Student;