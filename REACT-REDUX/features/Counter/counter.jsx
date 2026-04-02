import { useDispatch, useSelector } from "react-redux";
import { increment, decrement, reset } from './counterSlice';


function Counter() {
  const dispatch = useDispatch();
  const count = useSelector((state) => state.counter.count)

  return (
    <div style={{textAlign:'center', marginTop: '50px'}} >
      
     <h2>Count : {count}</h2>
     <button className="btn btn-success" onClick={() => dispatch(increment())}>+</button>{" "}
     <button className="btn btn-success" onClick={() => dispatch(decrement())}>-</button>{" "}
     <button className="btn btn-secondary" onClick={() => dispatch(reset())}>Reset</button>
    
    </div>
  );
}

export default Counter;
