import { useState } from 'react'
import './App.css'

function App() {
const [name,setName] = useState('');
const [password,setPassword] = useState('');
const [email,setEmail]=useState('');
const [city,setCity] = useState('');

  return (
    <>
 
  <h1>Controller Component</h1>
  <form action="" method="get"></form>
  <input  type="text" placeholder="Enter Name" value={name} onChange={(event)=>setName(event.target.value)}/>
  <br/><br/>
  <input  type="password" placeholder="Enter Password" value={password} onChange={(event)=>setPassword(event.target.value)} />
  <br/><br/>
  <input  type="text" placeholder="Enter Email" value={email} onChange={(event)=>setEmail(event.target.value)} />
  <br/><br/>
  <input  type="text" placeholder="Enter City" value={city} onChange={(event)=>setCity(event.target.value)}/>
  <br/><br/>
  <button>Submit</button>
  <button onClick={()=>{setName('');setPassword('');setEmail('');setCity('')}} >Clear</button>
  <h2>Name : {name}</h2>
  <h2>Password : {password}</h2>
  <h2>Email : {email}</h2>
  <h2>City : {city}</h2>
    </>
  )
}

export default App
