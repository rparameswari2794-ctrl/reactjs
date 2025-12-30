import "./Mini1.css";
function PersonalBio(props){
    return(
        <div className="bio">
            <h2>Name: {props.name}</h2>
            <p>Age: {props.age}</p>
            <p className="bio-text">Bio: {props.bio}</p>
        </div>
    );
}
export default PersonalBio;





