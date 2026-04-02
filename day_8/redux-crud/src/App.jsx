import 'bootstrap/dist/css/bootstrap.min.css'
import {BrowserRouter, Route, Routes} from 'react-router-dom'
import Student from './Students'
import CreateStudent from './createStudent'
import UpdateStudent from './UpdteStudent'


function App() {


  return (
    <>

   <BrowserRouter>

   <Routes>
    <Route path='/' element={<Student />}></Route>
    <Route path='/create' element= {<CreateStudent />} ></Route>
    <Route path='/update' element= {<UpdateStudent />} ></Route>

   </Routes>
   
   </BrowserRouter>
   
    </>
  )
}

export default App
