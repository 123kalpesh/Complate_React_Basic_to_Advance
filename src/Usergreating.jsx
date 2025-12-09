
function Usergreating(props){
    const styles = {
        border: "2px solid blue",
        width: "250px",
        hight: "150px",
        padding: "10px",
        margin: "10px",
        borderRadius: "5px",
        backgroundColor: "#e0f7fa"
    };
    const loggedInMessage = (
        <div style={styles}>
            <h1>Welcome Back!</h1>
            <h2>Hello, {props.username}!</h2>
            <p>You are logged in.</p>
        </div>
    );
    const loggedOutMessage = (
        <div style={styles}>
            <h1>Welcome {props.username}!</h1>
            <p>Please log in to continue.</p>
        </div>
    );
    // if(props.isLoggedIn){
    //     return loggedInMessage;
    // }else{
    //     return loggedOutMessage;
    // };

    return(
        props.isLoggedIn ? loggedInMessage : loggedOutMessage
    ); 
}
export default Usergreating;