
import PersonalBio from "./personal.jsx";
function App(){
  const employee=[{name:"Vetri",age:25,bio:"Web Developer"},{name:"Ajay",age:28,bio:"UI Designer"}]
  return(
    <div>
      {employee.map((employee,index)=>(<PersonalBio 
   key={index}
   name={employee.name}
   age={employee.age}
   bio={employee.bio}/>))}
   
    </div>
  );
}
export default App;







