function Greeting({isLoggedIn}) {
    return (
        <div>
            <h1>conditional rendering with using ternary operator</h1>
            {isLoggedIn ? <p>Welcome Back!</p> : <p>Please log in</p> }
        </div>
    );
}

export default Greeting;