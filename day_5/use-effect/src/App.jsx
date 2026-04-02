import { useState } from 'react'
import './App.css'
import { useEffect } from 'react'
import Mounted from './mounting'
import Updated from './updating'

function App() {
  // const [count, setCounter] = useState(0)
  const [isDisable,setDisable]= useState(false)
  // useEffect( ()=>{
  //   console.log("component mounted");
  // },[count,data])

  // function updateCount(){
  //   setCounter(count + 1)
  // }

  // function updateData(){
  //   setData("Preet")
  // }

  return (
    <>
      {/* <h1>Button clicked {count} times</h1>
      <button onClick={updateCount}>click</button>
      <h1>Button clicked {data} </h1>
      <button onClick={updateData}>Update Data</button><br/> <br/> */}
      

      <h1>useEffect life cycle</h1>
        {!isDisable &&
          <>
            <h2>Mounting - Componnent loads first time </h2>
            <Mounted />
            <h2>Updating - Componnent re-renders on state/props change </h2>
            <Updated/>
          </>
          

        }
          <br></br>
        <button onClick={() => setDisable(!isDisable)}> {!isDisable ? "Hide" : "Show"} Component</button>
       
    </>
  )
}

export default App
