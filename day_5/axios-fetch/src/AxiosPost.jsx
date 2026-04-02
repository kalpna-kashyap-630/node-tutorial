import React, { useState } from "react";
import axios from 'axios';



function AxiosPost() {
   
    const data = {fname : "", lastname : ""};
    const [inputData, setInputdata]= useState(data)

    const handleData = (e) =>{
        setInputdata({...inputData, [e.target.name]:e.target.value})
    }
    const handleSubmit = (e)=>{
    e.preventDefault();

       axios.post("http://jsonplaceholder.typicode.com/users", inputData)
       .then((response)=>{
        console.log(response)
       })
   
    }
    return (
        
        <>
        <label>First Name: </label>
        <input type="text" name='fname' value={inputData.fname} onChange={handleData} /><br/><br/>
        <label>Last Name: </label>
        <input type="text" name='lastname' value={inputData.lastname} onChange={handleData}  /><br/>
         <br />
        <button onClick={handleSubmit} >Submit</button>
        </>
    )
}
export default AxiosPost;