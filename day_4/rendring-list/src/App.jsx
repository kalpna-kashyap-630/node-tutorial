import Rendering from './rendering'
import List from './list'
import Conditional from './conditional'
import Ternary from './ternary'
import Hookconditional from './hooksconditonal'
import './App.css'

function App() {

  return (
    <>
     <div>
      <h1>Example of List Rendring with Array</h1>
      <Rendering />
      <h1>Example of List Rendring with object</h1>
      <List />
      <h1>conditional rendering with using if statement </h1>
      <Conditional />
      <Ternary />
      <Hookconditional />
     </div>
    </>
  )
}

export default App
