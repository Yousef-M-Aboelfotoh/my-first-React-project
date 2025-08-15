import { useState } from "react";
// old way to state data
// let name = "yarob";

export default function UseStateComp() {
  // new good way to use state data
  //   console.log(useState());
  const [name, SetName] = useState("yarob");
  //   let value = state[0];
  //   let setValue = state[1];
  function butonClicked() {
    name === "yarob" ? SetName("yousef") : SetName("yarob");
  }

  return (
    <div>
      <button onClick={butonClicked}>Click me</button>
      <h1>{name}</h1>
    </div>
  );
}
