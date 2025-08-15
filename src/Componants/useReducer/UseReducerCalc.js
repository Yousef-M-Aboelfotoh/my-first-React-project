import { useState, useReducer } from "react";

// import
import resultReducer from "../../Reducers/calcReducer";

export default function UseReducerCalc() {
  //     name    dispatch              reducer function
  const [result, dispatch] = useReducer(resultReducer, 10);
  const [firstIndex, setFirstIndex] = useState(0);
  const [secondIndex, setSecondIndex] = useState(0);

  function sum() {
    dispatch({
      type: "sum",
      payload: {
        fNum: firstIndex,
        sNum: secondIndex,
      },
    });
  }
  function sub() {
    dispatch({ type: "sub", payload: { fNum: firstIndex, sNum: secondIndex } });
  }
  function mul() {
    dispatch({ type: "mul", payload: { fNum: firstIndex, sNum: secondIndex } });
  }
  function div() {
    dispatch({ type: "div", payload: { fNum: firstIndex, sNum: secondIndex } });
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
              onClick={sum}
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
              onClick={sub}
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
              onClick={mul}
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
              onClick={div}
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
              {result}
            </h2>
          </div>
        </div>
      </div>
    </>
  );
}
