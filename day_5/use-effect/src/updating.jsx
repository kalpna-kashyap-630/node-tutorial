import { useState } from "react";
import { useEffect } from "react";

function Updated(){
const [count , setCount]= useState(0);
useEffect(()=>{
    if(count > 0){
        alert("Component updated")
        console.log("Component Updated Count:", count);
    } 
},[count]);
return(
    <div>
        <h2>{count}</h2>
        <button onClick={()=> setCount(count + 1)}>Increase</button>
    </div>
)
}
export default Updated;