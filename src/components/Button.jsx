//useEffect para actualizar tiene un areglo de dependencias (estados y props) se ejecuta cuando se monta el componente y cuando se actualiza los estados o propiedades.
//useEffect para desmontar tiene un arreglo vacio y se retorna una funcion que se ejecutara cuando el componente se desmonte

import { useState, useEffect } from "react";

const Button = () => {
  const [value, setValue] = useState(1);
  const [val, setVal] = useState("");

  const updateVal = () => {
    setVal(val + "a");
  };
  const powersOfNumber = () => {
    setValue(value * 5);
  };

  useEffect(() => {
    console.log("hello component");
    return () => {
      console.log("the component was unmounted");
    };
  }, []);

  return (
    <div>
      <h1>button component</h1>
      <h4>{value}</h4>
      <h4>{val}</h4>
      <button type="button" onClick={powersOfNumber}>
        powers of five
      </button>
      <button type="button" onClick={updateVal}>
        more words
      </button>
    </div>
  );
};

export default Button;
