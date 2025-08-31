import { useState, useEffect } from "react";

const User = (props) => {
  const [name, setName] = useState(props.name);

  console.log(props);

  useEffect(() => {
    setName(props.name);
    console.log(name);
    console.log(props);
  }, [name]);

  return (
    <div>
      <h1>user component</h1>
      <h5>{name}</h5>
    </div>
  );
};

export default User;
