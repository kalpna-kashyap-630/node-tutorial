
function CallFun() {

    // alert("Button clicked!");

  return (
    <div>
        <hr />
      <h1>Event and function call</h1>
      <button onClick={CallFun}>Click Me</button>
    </div>
  );
}

function Sum(){
    let x = 10;
    let y = 10;
  

    function showSum(){
        let sum = x+y;
        alert("sum = " +sum);
    }
 
    return (
        <div>
            <hr />
            <h1>sum of Two values :</h1>
            <h1>x = {x}</h1>
            <h1>x = {y}</h1>
            
            <button onClick={showSum}>sum</button>
        </div>
        
    );
}


export default CallFun;
export {Sum};
