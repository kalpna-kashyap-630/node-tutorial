import { useState } from "react";

function LoginToggle(){
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const toggleLogin =() => {
        setIsLoggedIn(!isLoggedIn);
    };

    return (
        <div>
            <h2>{isLoggedIn ? "Welcome Back!" : "Please Log In"}</h2>

            <button onClick={toggleLogin}>{isLoggedIn ? "Logout" :"Login"}</button>
        </div>
    )
}

export default LoginToggle;