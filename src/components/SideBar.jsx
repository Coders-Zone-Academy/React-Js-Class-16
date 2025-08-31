import { useEffect } from "react";

const SideBar = () => {
  //useffect for mounted
  useEffect(() => {
    console.log("this component was mounted");
  }, []);
  //useEffect for mounted and unmounted
  useEffect(() => {
    console.log("this component was mounted");
    return () => {
      console.log("this component was unmounted");
    };
  }, []);
  //useEffect for mounted and update
  useEffect(() => {
    console.log("this component was mounted or was updated");
  }, [count]);

  return (
    <div>
      <h1>sidebar component</h1>
    </div>
  );
};

export default SideBar;
