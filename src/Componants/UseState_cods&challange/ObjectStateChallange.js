import { useState } from "react";

export default function ObjectStateChallange() {
  const [player, setPlayer] = useState({
    fName: "",
    lName: "",
    score: 10,
  });
  const st = {
    backgroundColor: "#fafafa",
    width: "30px",
    height: "30px",
    outline: "none",
  };
  return (
    <div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <label htmlFor="">Score</label>
          <p>{` => ${player.score} =>`}</p>
          <button
            style={st}
            type="button"
            onClick={(e) => {
              setPlayer({ ...player, score: player.score + 1 });
            }}
          >
            +1
          </button>
        </div>
        <div>
          <label htmlFor="">first name</label>
          <input
            type="text"
            value={player.fName}
            onChange={(e) => {
              setPlayer({ ...player, fName: e.target.value });
            }}
          />
        </div>
        <hr />
        <div>
          <label htmlFor="">last name</label>
          <input
            type="text"
            value={player.lName}
            onChange={(e) => {
              setPlayer({ ...player, lName: e.target.value });
            }}
          />
        </div>
      </form>
      <form>
        
      </form>
    </div>
  );
}
