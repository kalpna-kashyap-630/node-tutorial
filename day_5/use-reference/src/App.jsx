import { useState } from 'react'

import './App.css'

function App() {
  const refElement = useRef("");
  const [name, setName] = useState("kalpna")
  console.log(refElement)
function Reset(){
  setName("")
  refElement.current.focuss()
    }

  return (
    <>
   <h1>Learning useRef</h1>
   <input ref={refElement} type="text" value={name} onChange={(e)=> setName(e.target.value)} />
    <br/>
    <button onClick={Reset}>Reset</button>
    </>
  )
}

export default App
