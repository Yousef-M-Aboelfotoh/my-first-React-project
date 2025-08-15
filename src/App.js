/* eslint-disable jsx-a11y/anchor-is-valid */
import "./App.css";
// component
import Post from "./Componants/Post";
import BtnCollection from "./Componants/BtnCollection";
import UseStateComp from "./Componants/UseState_cods&challange/UseStateComp";
import MyInput from "./Componants/UseState_cods&challange/MyInput";
import ObjectStateChallange from "./Componants/UseState_cods&challange/ObjectStateChallange";
import UseStateArray from "./Componants/UseState_cods&challange/UseStateArray";
import ArrarStateChallange from "./Componants/UseState_cods&challange/ArrarStateChallange";
import LoanForm from "./Componants/FirstProject_UseState/LoanForm";
import UseReducerCalc from "./Componants/useReducer/UseReducerCalc";
import { UserContext } from "./Componants/Context/UserContext";
// import { TodosContext } from "./Componants/Context/TodosContext";
import { useState, useEffect } from "react";
import CalcRedux from "./Componants/Studyredux/CalcRedux";
import ReduxWether from "./Componants/WetherApp/ReduxWether";
import ToDoList from "./Componants/ToDoApp/ToDoList";
import { v4 as uuidv4 } from "uuid";
import AccordionCh from "./MaterialUiChallange/AccordionCh";
import { Route, Routes, Link } from "react-router-dom";
import { ToastProvider } from "./Componants/Context/ToastContext";
import TodosProvider from "./Componants/Context/TodosContext";
import WetherApp from "./Componants/WetherApp/WetherApp";
const showCatigory = true;
function App() {
  // take userData
  // for loanForm file
  let title = "Loan Project";
  const posts = [
    {
      id: 1,
      title: "post 1",
      body: " body 1",
    },
    {
      id: 2,
      title: "post 2",
      body: "body 2",
    },
    {
      id: 3,
      title: "post 3",
      body: "body 3",
    },
    {
      id: 4,
      title: "post 4",
      body: "body 4",
    },
  ];
  const postList = posts.map((post) => {
    return <Post key={post.id} title={post.title} body={post.body} />;
  });

  // // To Do Content

  // my functions and variables
  // 0.2 local storage (Update it bu useEffect in todoList Class)
  // const data = JSON.parse(localStorage.getItem("todos"));
  // const initTodos = data ? data : [];

  // const initTodos = [
  //   {
  //     id: uuidv4(),
  //     title: "هنا يكتب عنوان المهمه",
  //     details: "تفاصيل المهمه",
  //     isCompleted: false,
  //   },
  // ];

  //   // variables
  // const [titleInput, setTitleInput] = useState("");
  // const [todos2, setTodos] = useState(initTodos);

  return (
    <div>
      <div className="practic">
        <header className="App-header">
          <h3 className="header">Tarmez Acadmy</h3>
          <ul>
            <li>
              <Link to="/Home">Home</Link>
            </li>
            <li>
              <Link to="/Loan">Loan</Link>
            </li>
            <li>
              <Link to="/AccordionCh">Accordion</Link>
            </li>
            <li>
              <Link to="/ToDoList">To Do List</Link>
            </li>
            <li>
              <Link to="/calc-useReducer">calc</Link>
            </li>
            <li>
              <Link to="/calcRedux">calcRedux</Link>
            </li>
            <li>
              <Link to="/WetherApp">Wether</Link>
            </li>
            <li>
              <Link to="/WetherRedux">WetherRedux</Link>
            </li>
          </ul>
        </header>
      </div>

      <div>
        <Routes>
          <Route path="/Loan" element={<LoanForm />} />
          <Route path="/AccordionCh" element={<AccordionCh />} />

          <Route path="/">
            <Route path="/home" element={postList} />
          </Route>

          <Route path="/ToDoList">
            <Route
              path="/ToDoList"
              element={
                <TodosProvider>
                  <ToastProvider>
                    <ToDoList />
                  </ToastProvider>
                </TodosProvider>
              }
            />
          </Route>
          <Route path="/calc-useReducer" element={<UseReducerCalc />} />
          <Route path="/calcRedux" element={<CalcRedux />} />
          <Route path="/WetherApp" element={<WetherApp />} />
          <Route path="/WetherRedux" element={<ReduxWether />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;

// function AppSideMenu() {
//   if (showCatigory) {
//     return <BtnCollection />;
//   }
//   return <div>no</div>;
// }

/* <div className="practic">
        <header className="App-header">
        <h1 className="header">Tarmez Acadmy</h1>
        </header>
        <div>
        <hr />
        <hr />
          <ArrarStateChallange />
          <hr />
          <hr />
          <h1>Using Array with state</h1>
          <UseStateArray />
          <hr />
          <hr />
          <h1>state challange</h1>
          <ObjectStateChallange />
          <hr />
          <hr />
          <h1>Add UseState On some inputs</h1>
          <MyInput />
          <UseStateComp />
        </div>
        <hr />
        <hr />
        <h1>first Challange</h1>
        <div className="container">
          <div className="mid-dec">{postList}</div>
          <div className="side-sec">
            <AppSideMenu />
          </div>
        </div>
      </div> */

/*
  <Post title="post1" body="body1">
            <h2>Hi from app.js file iam child 1</h2>
          </Post>
          <Post title="post2" body="body2">
            <div>
              <section>
                <ul>
                  <li style={{ cursor: "pointer" }}>Lorem, ipsum. </li>
                  <li>kelo</li>
                  <li>anything.</li>
                  <li>fart</li>
                </ul>
              </section>
            </div>
          </Post>
          <Post title="post3" body="body3">
            <select>
              <option value={55}>op 0.1</option>
              <option>op 0.2</option>
              <option>op 0.3</option>
              <option>op 0.4</option>
            </select>
          </Post>
          <Post title="post4" body="body4" />
          <Post title="post5" body="body5" />
          <Post title="post6" body="body6" />
          <Post title="post7" body="body7" />
  */
