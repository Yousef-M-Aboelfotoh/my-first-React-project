import { useContext, useState } from "react";
import "./FormStyle.css";
import Modal from "./Modal";
import SingleGenaricInput from "./SingleGenaricInput";
import { LoanInputContexts } from "../Context/LoanFormInputContext";
import { UserContext } from "../Context/UserContext";
export default function LoanForm() {
  // props (stats)
  let User = useContext(UserContext);
  const [errorMsg, setErrorMsg] = useState(null);
  const [showModal, setShowModal] = useState(false);
  let [loanInputs, setLoanInputs] = useState({
    name: User.name,
    age: "",
    phone: "",
    isEmployee: false,
    slaryRange: "",
  });
  // finctions
  function handleSubmitClick() {
    setShowModal(true);
    if (loanInputs.age < 18 || loanInputs.age > 100) {
      setErrorMsg("Age Must Be Between 18 and 100");
    } else if (loanInputs.slaryRange === "less than 500") {
      setErrorMsg("Your salary do not cover loan requirment");
    } else {
      setErrorMsg(null);
    }
  }
  function handleDivClick() {
    if (showModal === true) {
      setShowModal(false);
    }
  }
  function HandleAddingData(value, name) {
    switch (name) {
      case "name":
      case "Name":
        setLoanInputs({ ...loanInputs, name: value });
        break;
      case "age":
      case "Age":
        setLoanInputs({ ...loanInputs, age: value });
        break;
      case "Phone Number":
      case "phone number":
        setLoanInputs({ ...loanInputs, phone: value });
        break;
      case "isEmployee":
      case "IsEmployee":
        setLoanInputs({ ...loanInputs, isEmployee: value });
        break;
      case "slaryRange":
      case "SlaryRange":
        setLoanInputs({ ...loanInputs, slaryRange: value });
        break;

      default:
        console.log("no data to add");
        break;
    }
  }

  // some variable
  let btnIsDesable =
    loanInputs.name === "" || loanInputs.age === "" || loanInputs.phone === "";
  // jsx code
  return (
    <UserContext.Provider
      value={{
        userName: "Marvel",
        name: "Yousef",
        email: "yousefaboelfotoh4@gmail.com",
      }}
    >
      <div onClick={handleDivClick}>
        <div className="App">
          <div className="Project01">
            <div className="containerForm">
              {/* <h1 style={{ color: "white" }}>Hi Mr : {` ${User.name}`}</h1>
              <p style={{ color: "white" }}>
                Personal info {`UserName : ${User.userName}`}
              </p>
              <p style={{ color: "white" }}>{`E-mail : ${User.email}`}</p> */}
              <form
                className="form"
                onSubmit={(e) => {
                  e.preventDefault();
                }}
              >
                <h1>Loan Request</h1>
                <LoanInputContexts.Provider
                  value={{
                    LableTitle: "Name",
                    HandleChange: HandleAddingData,
                    InputValue: loanInputs.name,
                  }}
                >
                  <SingleGenaricInput />
                </LoanInputContexts.Provider>
                {/* phone input ----------- */}
                <LoanInputContexts.Provider
                  value={{
                    LableTitle: "Phone Number",
                    HandleChange: HandleAddingData,
                    InputValue: loanInputs.phone,
                  }}
                >
                  <SingleGenaricInput />
                </LoanInputContexts.Provider>
                {/* Age Input  */}
                <LoanInputContexts.Provider
                  value={{
                    LableTitle: "Age",
                    HandleChange: HandleAddingData,
                    InputValue: loanInputs.age,
                  }}
                >
                  <SingleGenaricInput />
                </LoanInputContexts.Provider>

                <div className="FormStyle">
                  <label>Is You Employee</label>
                  <input
                    type="checkbox"
                    checked={loanInputs.isEmployee}
                    onChange={(e) => {
                      setLoanInputs({
                        ...loanInputs,
                        isEmployee: e.target.checked,
                      });
                    }}
                  />
                </div>
                <div className="FormStyle">
                  <label>Salary Range</label>
                  <select
                    value={loanInputs.slaryRange}
                    onChange={(e) => {
                      setLoanInputs({
                        ...loanInputs,
                        slaryRange: e.target.value,
                      });
                    }}
                  >
                    <option> --- select salary --- </option>
                    <option>less than 500</option>
                    <option>between 500 and 3000</option>
                    <option>above 3000</option>
                  </select>
                </div>
                <div>
                  <button
                    className={btnIsDesable ? "desabled" : ""}
                    disabled={btnIsDesable}
                    id="submit-loan-button"
                    onClick={handleSubmitClick}
                  >
                    Submit
                  </button>
                </div>
              </form>

              <Modal errorMsg={errorMsg} isVisable={showModal} />
            </div>
          </div>
        </div>
      </div>
    </UserContext.Provider>
  );
}
