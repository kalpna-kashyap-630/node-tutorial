import { useState } from "react";
function State(){
  
    const [fruit,setFruit]=useState("Apple");
    const handleFruit= ()=>{
        setFruit("Mango")
    }
    return (
        <div>
            <h1>State in React Js</h1>
           <h2>{fruit}</h2>
           <button onClick={handleFruit} >Change Fruit Name</button>
           
            
        </div>
    )
}
export default State;