
import { useEffect } from 'react'
import './App.css'

function App() {
  
  useEffect(()=>{
    getUsersData();
  },[]);
   async function getUsersData() {
    const url = "https://dummyjson.com/users";
    let response = await fetch(url)
    response =response.json()
    console.log(response);
  }

  return (
    <>
 <h1>Fetch data from API with using useEffect</h1>
    </>
  )
}

export default App
