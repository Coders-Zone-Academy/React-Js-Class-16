import { useState, useEffect } from "react";

const Card = () => {
  const [value, setValue] = useState(true);
  const [number, setNumber] = useState(100);

  const decrement = () => {
    setNumber(number - 1);
  };

  useEffect(() => {
    setNumber(number + 1);
    if (number === 98) {
      console.log("is my favorite number");
    }
  }, [value]);

  return (
    <div>
      <h1>card component</h1>
      <h3>value is: {value.toString()}</h3>
      <h3>number is: {number}</h3>
      <button type="button" onClick={() => setValue(!value)}>
        change value
      </button>
      <button type="button" onClick={decrement}>
        decrement number
      </button>
    </div>
  );
};

export default Card;
