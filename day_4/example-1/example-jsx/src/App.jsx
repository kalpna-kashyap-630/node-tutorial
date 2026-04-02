
import './App.css'
import User from './props'
import CallFun from './event'
import {Sum} from './event'
import State from './state'
import Counter from './counter'

function App() {
  // let name="suhani";
  // let age=25;
  // let email="suhani@gmail.com"

  //props with object

  let userObj={
    name:"suhani",
    age:25,
    email:"suhani@gmail.com"
  }
    let userObj1={
    name:"suman",
    age:25,
    email:"suman@gmail.com"
  }

  return (
    <>

  <h1>Props in React js</h1>
   {/* <User name={name} age={age} email={email} /> */}
   
   <User user={userObj} />
   <User user={userObj1} />
   <CallFun />
   <Sum />
   <State />
   <Counter />

    </>
  )
}

 

export default App
