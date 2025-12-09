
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

import MyHooks from './My-Hooks.jsx';

function App() {
  return (
    <>
    <Header/>  
    <Usergreating isLoggedIn={false} username="Prasad"/>
    <MyHooks/>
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
