import { useState } from "react";
// redux imports
import { useSelector, useDispatch } from "react-redux";
import { sum, sub, mul, div } from "../../features/calcs/calcSlice";

export default function CalcRedux() {
  const [firstIndex, setFirstIndex] = useState();
  const [secondIndex, setSecondIndex] = useState();

  // create result variable
  const resultState = useSelector((state) => state.calc.result);
  const dispatch = useDispatch();

  function handleSum() {
    dispatch(
      sum({
        firstNumber: firstIndex,
        secondNumber: secondIndex,
      })
    );
  }
  function handleSub() {
    dispatch(
      sub({
        firstNumber: firstIndex,
        secondNumber: secondIndex,
      })
    );
  }
  function handleMul() {
    dispatch(
      mul({
        firstNumber: firstIndex,
        secondNumber: secondIndex,
      })
    );
  }
  function handleDiv() {
    dispatch(
      div({
        firstNumber: firstIndex,
        secondNumber: secondIndex,
      })
    );
  }
  return (
    <>
      <div
        style={{
          width: "100%",
          minHeight: "86vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <div
          className="container"
          style={{
            maxWidth: "800px",
            maxHeight: "600px",
            marginTop: "30px",
            minWidth: "450px",
            minHeight: "300px",
            backgroundColor: "#ddf4f7ff",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "flex-start",
          }}
        >
          <div
            style={{ display: "flex", marginBottom: "10px", marginTop: "30px" }}
          >
            <input
              type="number"
              value={firstIndex}
              onChange={(e) => {
                setFirstIndex(e.target.value);
              }}
              style={{
                outline: "none",
                border: "1px solid #5a5858ff",
                padding: "10px 15px",
                borderRadius: "4px",
              }}
              placeholder="FirstIndex"
            />
            <input
              type="number"
              value={secondIndex}
              onChange={(e) => {
                setSecondIndex(e.target.value);
              }}
              style={{
                outline: "none",
                border: "1px solid #5a5858ff",
                padding: "10px 15px",
                borderRadius: "4px",
              }}
              placeholder="SecondIndex"
            />
          </div>
          <div>
            <button
              style={{
                padding: "10px 15px",
                border: "none",
                fontSize: "14px",
                margin: "3px",
              }}
              onClick={handleSum}
            >
              Sum +
            </button>
            <button
              style={{
                padding: "10px 15px",
                border: "none",
                fontSize: "14px",
                margin: "3px",
              }}
              onClick={handleSub}
            >
              Sub -
            </button>
            <button
              style={{
                padding: "10px 15px",
                border: "none",
                fontSize: "14px",
                margin: "3px",
              }}
              onClick={handleMul}
            >
              Mult *
            </button>
            <button
              style={{
                padding: "10px 15px",
                border: "none",
                fontSize: "14px",
                margin: "3px",
              }}
              onClick={handleDiv}
            >
              Div /
            </button>
          </div>
          <div style={{ paddingTop: "50px" }}>
            <h2
              style={{
                fontSize: "16px",
                color: "black",
              }}
            >
              {resultState}
            </h2>
          </div>
        </div>
      </div>
    </>
  );
}
