import { useEffect } from "react";
function Mounted(){
    useEffect(()=>{
        alert("Component mount")

        return () => {
            console.log("Cleanup before update/unmount");
            alert("Component un-mount")
        };
    },[]);

    return(
        <div>
            <h2>moutning</h2>
        </div>
    )  
}

export default Mounted;
