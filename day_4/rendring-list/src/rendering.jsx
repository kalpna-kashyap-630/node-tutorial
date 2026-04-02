

function FruitList(){
    const fruits = ["Apple", "Orange", "Cherry"];

    return(
        <ul>
            {fruits.map((fruit,index) => (
                <li key={index}>{fruit}</li>
            ))}
        </ul>
    );
}

export default FruitList;