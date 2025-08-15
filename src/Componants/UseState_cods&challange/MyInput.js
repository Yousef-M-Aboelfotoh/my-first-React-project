import { useState } from "react";

export default function MyInput() {
  const [myInputValue, setMyInputValue] = useState({
    name: "",
    email: "",
    age: 0,
    generalInfo: "",
    isStudent: false,
    country: "",
    gender: "male",
  });

  return (
    <div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
        }}
      >
        <label htmlFor="name">Name</label>
        <input
          type="text"
          id="name"
          autoComplete="false"
          value={myInputValue.name}
          onChange={(e) => {
            // advancd syntax
            setMyInputValue({ ...myInputValue, name: e.target.value });

            // // new syntax
            // const newImputsValue = { ...myInputValue };
            // newImputsValue.name = e.target.value;
            // setMyInputValue(newImputsValue);

            // old way not good with hi scal apps
            // setMyInputValue({
            //   name: e.target.value,
            //   email: myInputValue.email,
            // });
          }}
        />
        <hr />

        <label htmlFor="Email">E-mail</label>
        <input
          type="text"
          id="Email"
          autoComplete="false"
          value={myInputValue.email}
          onChange={(e) => {
            setMyInputValue({ ...myInputValue, email: e.target.value });
            // const newImputsValue = { ...myInputValue };
            // newImputsValue.email = e.target.value;
            // setMyInputValue(newImputsValue);
          }}
        />
        <hr />

        <label htmlFor="Age">Age</label>
        <input
          type="number"
          id="Age"
          autoComplete="false"
          value={myInputValue.age}
          onChange={(e) => {
            setMyInputValue({ ...myInputValue, age: e.target.value });
            // const newImputsValue = { ...myInputValue };
            // newImputsValue.age = e.target.value;
            // setMyInputValue(newImputsValue);
          }}
        />
        <hr />

        <label htmlFor="info">GenralInfo</label>
        <textarea
          onChange={(e) => {
            setMyInputValue({ ...myInputValue, generalInfo: e.target.value });
          }}
        >
          {myInputValue.generalInfo}
        </textarea>
        <hr />

        <label htmlFor="">Are You Student</label>
        <input
          type="checkbox"
          checked={myInputValue.isStudent}
          onChange={(e) => {
            setMyInputValue({ ...myInputValue, isStudent: e.target.checked });
          }}
        />
        <hr />

        <label htmlFor="Select">Select menu</label>
        <select
          id="Select"
          value={myInputValue.country}
          onChange={(e) => {
            setMyInputValue({ ...myInputValue, country: e.target.value });
          }}
        >
          <option>Country</option>
          <option>Egypt</option>
          <option>KSA</option>
          <option>syria</option>
        </select>
        <hr />
        <label htmlFor="male">male</label>
        <input
          checked={myInputValue.gender === "male"}
          type="radio"
          name="gender"
          onChange={(e) => {
            setMyInputValue({ ...myInputValue, gender: "male" });
          }}
        />
        <label htmlFor="femail">femail</label>
        <input
          checked={myInputValue.gender === "femail"}
          value="femail"
          type="radio"
          name="gender"
          id="femail"
          onChange={(e) => {
            setMyInputValue({ ...myInputValue, gender: e.target.value });
          }}
        />

        <hr />

        <button>Submit</button>
      </form>
      <hr />
    </div>
  );
}
