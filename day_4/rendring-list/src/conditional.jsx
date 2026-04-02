
// conditional rendering with using if statement 

function status({isOnline}) {
    let statusMessage;
    if(isOnline) {
        statusMessage = "Online";
    } else {
        statusMessage = "offline"
    }

    return <p>Status: {statusMessage}</p>
}

export default status;