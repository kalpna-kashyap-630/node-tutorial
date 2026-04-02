import { useEffect } from "react";
import { useState } from "react";

function Effect(){
    const [counter,setCounter]=useState(0);
    const [data,setData] = useState(0);

    useEffect(() => {
    //   callOne();
    alert('your count is increase')
    
    counterFunction();
    },[counter])

    function counterFunction(){
        console.log("counterFunction", counter);
    }

    function callOne(){
        console.log("callOne function called");
    }
    return (
        <div>
            <h1>Example of useEffect Hook</h1>
            <button onClick={() => setCounter(counter+1)} >Counter :{counter}</button>
            <button onClick={() => setData(data+1)} >Data :{data}</button>
        </div>
    )
}

export default Effect;