
import { useEffect } from 'react';
import './App.css'

function App() {
  useEffect(()=>{
  getUsersData();
  },[])
async function getUsersData() {
  const url ="https://dummyjson.com/users";
  let response = await fetch(url)
  response = await response.json()
  console.log(response);
}

  return (
    <>
     <h1>Fetch data from API with Get Method</h1>
    </>
  )
}

export default App
