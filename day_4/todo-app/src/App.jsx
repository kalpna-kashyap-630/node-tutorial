import { useState } from 'react';
import './App.css'

function App() {

let [todolist,setTodolist]=useState([])

  let saveToDoList=(event)=>{

    let toname=event.target.toname.value;

    if(!todolist.includes(toname)){

     //add new data
      let finalTodolist=[...todolist,toname]
      setTodolist(finalTodolist)

      event.target.toname.value = "";  //clear input field
    }
     else{
      alert("todo name Allready Exists ");
    }

    event.preventDefault();
  }
    
  let list=todolist.map((value,index) =>{

    return(
      <TodoListItems value={value} key={index} indexNum={index}

      todolist={todolist}
      setTodolist={setTodolist}   

      />
    )
  })

  return (
    <>
     <h1>Todo List</h1>
     <form onSubmit={saveToDoList} >
      <input type="text" name="toname" /> <button>save</button>
     </form>
     <div className='outerDiv'> 
      <ul>
      {list}
     </ul>
     </div>
    

    </>
  )
}

export default App

function TodoListItems({value, indexNum,todolist,setTodolist}){

  let deleteRow = ()=>{
    let finaldata=todolist.filter((v,i)=>i!=indexNum)
    setTodolist(finaldata)
  }

  return(
    <li> {indexNum +1} {value} <span onClick={deleteRow}> &times;</span> </li>
  )
}