import './Food.css';

function Food() {
    const food1 = "Pizza";
    const food2 = "Sushi";
    const food3 = "Burger";
    
    
    return (
       <ul>
        <li>{food1.toUpperCase()}</li>
        <li>{food2.toUpperCase()}</li>
        <li>{food3.toUpperCase()}</li>
      </ul>
    );
}
export default Food;