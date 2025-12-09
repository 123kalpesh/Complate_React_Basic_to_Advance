// onclick Event :- Hides Profile Picture on Click
//                  oncllick theory is same as button click event
//                  we can use callback function or inline function
function Profilepic(){
    const imgUrl = './src/assets/profile.png';
    const handleClick = (e)=>{
        e.target.style.display = "none";
    }   
    return(
        <img onClick={(e)=> handleClick(e)} src={imgUrl} alt="Profile Pic"/>
    )
}
export default Profilepic;