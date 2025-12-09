
import styles from './Buttons.module.css';
import Profilepic from './profilepic';
//import profile from '../assets/profile.png';

//here the process of module css styling 
//that helps to avoid the css conflict issues in react app
//by scoping the css to the component only
//and not affecting other components
//this is done by importing the css module and using the className attribute
function Buttons(){

    return(
        <button className={styles.Buttons}>Click Me</button>
    )
}
export default Buttons;