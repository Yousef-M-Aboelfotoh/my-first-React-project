import { useContext } from "react";
import { LoanInputContexts } from "../Context/LoanFormInputContext";

export default function SingleGenaricInput() {
  let inputContext = useContext(LoanInputContexts);
  return (
    <>
      <div className="FormStyle">
        <label>{inputContext.LableTitle}</label>
        <input
          type="text"
          value={inputContext.InputValue}
          onChange={(e) => {
            inputContext.HandleChange(e.target.value, inputContext.LableTitle);
          }}
        />
      </div>
    </>
  );
}
