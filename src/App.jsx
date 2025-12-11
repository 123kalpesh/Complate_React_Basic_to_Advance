
import Box from './Box.jsx';
import Button from './Button.jsx';
import Buttons from './Buttons/Buttons.jsx';
import Profilepic from './Buttons/profilepic.jsx';
import Card from './Card.jsx';
import Food from './Food.jsx';
import Footer from './Footer.jsx';
import Header from './Header.jsx';
import List from './List.jsx';
import Student from './Student.jsx';
import Usergreating from './Usergreating.jsx';
import MyOnClick from './MyOnClick.jsx';
import Counter from './Counter.jsx';
import MyHooks from './My-Hooks.jsx';
import Colorpicker from './Colorpicker.jsx';
import Update from './Update.jsx';
function App() {
  return (
    <>
    <Header/>  
    <Update/>
    <Usergreating isLoggedIn={false} username="Prasad"/>
    <Colorpicker/>
    <MyHooks/>    
    <MyOnClick/>
    <Counter/>
    <Student name="Raj" age={12} grade={8.6}/>
    <Student name = "Kalpesh" age = {21} grade={7.77}/>
    <Profilepic/>
    <Food/>
    <List/>
    <Button/>
    <Box/>
    <Buttons/>
    <Card/>
    <Card/>
    <Footer/> 
      
    </>
      

  )
    
}
export default App
