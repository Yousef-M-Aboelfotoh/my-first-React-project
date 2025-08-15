import { useState } from "react";
export default function Modal({ isVisable, errorMsg = null }) {
  if (isVisable) {
    return (
      <div id="modal">
        <div id="modal-Content">
          <h1 style={{ color: errorMsg ? "red" : "green" }}>
            {errorMsg === null ? "Form send Success" : errorMsg}
          </h1>
        </div>
      </div>
    );
  } else {
    return <></>;
  }
}
