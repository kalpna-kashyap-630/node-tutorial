import {useRef} from "react"
function Refrence(){

const inputRef = useRef(null);    
const inputHandler = () =>{
    console.log(inputRef);
    inputRef.current.focus();
    inputRef.current.style.color = "red";
    inputRef.current.placeholder = "Enter Password";
    // inputRef.current.value = "12345";
}

const toggleHandler=()=>{
    if(inputRef.current.style.display != 'none'){
        inputRef.current.style.display ='none'
    } else {
        inputRef.current.style.display = 'inline'
    }
}
    return(
        <div>
            <h1>Example of useRef</h1>
            <button onClick={toggleHandler} >toggle</button>
            <input ref={inputRef} type="text" placeholder="Enter user name" />
            <button onClick={inputHandler} >focus on Input field</button>
        </div>
    )
}

export default Refrence;