import "./Mini1.css";
function Greetings(props){
    return(
        <div className="greet">
            <h1>Hello {props.name}!</h1>
        </div>
    );
}
export default Greetings;