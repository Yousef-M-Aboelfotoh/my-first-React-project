import * as React from "react";
import Container from "@mui/material/Container";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import { useToast } from "../Context/ToastContext";
import { useState, useEffect, useMemo } from "react";
import Grid from "@mui/material/Grid";
import TextField from "@mui/material/TextField";
// dialog imports
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";

// import component
import Todo from "./Todo";

// reducer to handle actions [add , delete , update]
// import todoReducer from "../../Reducers/todosReducers";
import { useTodos, useTodosDispatch } from "../Context/TodosContext";
export default function ToDoList() {
  let [dialogTodo, setDialogTodo] = useState(null);
  const [titleInput, setTitleInput] = useState("");

  // reducer
  // const [todos, dispatch] = useReducer(todoReducer, []);
  const todos = useTodos();
  const dispatch = useTodosDispatch();
  // dialog state
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [shouUpdatedDilaog, setShouUpdatedDilaog] = useState(false);
  const [inputTitle, setInputTitle] = useState("");
  const [InputDetails, setInputDetails] = useState("");
  const { ShowHideToast } = useToast();
  const [filter, setFilter] = useState("");
  // useEffect To get localstorage items in first rendering
  useEffect(() => {
    dispatch({ type: "get" });
  }, []);

  /// filter handle functions
  function changeDisplayType(e) {
    setFilter(e.target.value);
  }
  let todosToBeRender;

  let completedTodos = useMemo(() => {
    return todos.filter((t) => {
      return t.isCompleted;
    });
  }, [todos]);

  let notcompletedTodos = useMemo(() => {
    if (todos != null) {
      return todos.filter((t) => {
        return !t.isCompleted;
      });
    }
  }, [todos]);

  filter === "done"
    ? (todosToBeRender = completedTodos)
    : filter === "notDone"
    ? (todosToBeRender = notcompletedTodos)
    : (todosToBeRender = todos);

  // functions for main componant
  function handleAddClick() {
    if (titleInput !== "") {
      dispatch({ type: "add", payload: { title: titleInput } });
      setTitleInput("");
      ShowHideToast("Task Added Successfuly");
    } else {
    }
  }
  // function for dialog

  // 1.0 delete
  function handleDelModalclose() {
    setShowDeleteDialog(false);
  }
  function handleDelete() {
    dispatch({ type: "delete", payload: { id: dialogTodo.id } });
    setShowDeleteDialog(false);
    ShowHideToast("Deleted Successfuly");
  }
  function showDelDialog(todo) {
    setShowDeleteDialog(true);
    setDialogTodo(todo);
  }

  // 2.0 update
  // update
  function showUpdateDialog(todo) {
    setShouUpdatedDilaog(true);
    setInputDetails(todo.details);
    setInputTitle(todo.title);
    setDialogTodo(todo);
  }
  function handleUpdateModalclose() {
    setShouUpdatedDilaog(false);
  }
  function handleUpdate() {
    dispatch({
      type: "update",
      payload: {
        title: inputTitle,
        details: InputDetails,
        id: dialogTodo.id,
      },
    });
    setShouUpdatedDilaog(false);
    ShowHideToast("Update Successfuly");
  }

  var todosJsx = todosToBeRender.map((t) => {
    return (
      <Todo
        key={t.id}
        todo={t}
        id={t.id}
        showDelete={showDelDialog}
        showUpdate={showUpdateDialog}
      />
    );
  });
  return (
    <>
      {/* delete Modal */}
      <Dialog
        style={{ direction: "rtl" }}
        open={showDeleteDialog}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">
          {"هل انت متأكد من حذف المهمة ؟"}
        </DialogTitle>
        <DialogContent>
          <DialogContentText fontSize={"40px"} id="alert-dialog-description">
            هل انت متاكد من الحذف ؟
          </DialogContentText>
          <DialogContentText
            fontWeight={"300"}
            fontSize={"20px"}
            id="alert-dialog-description"
          >
            لا يمكن التراجع في هذا الاجراء
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDelModalclose} color="info">
            الغاء
          </Button>
          <Button
            onClick={() => {
              handleDelete();
            }}
            color="warning"
            autoFocus
          >
            حذف
          </Button>
        </DialogActions>
      </Dialog>
      {/* ------ delete Modal------------ */}
      {/* Update Modal */}
      <Dialog
        style={{ direction: "rtl" }}
        open={shouUpdatedDilaog}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">
          {"هل انت متأكد من حذف المهمة ؟"}
        </DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            required
            margin="dense"
            id="todo"
            name="todoTitle"
            label="المهمة"
            type="text"
            variant="standard"
            fullWidth
            value={inputTitle}
            onChange={(e) => {
              setInputTitle(e.target.value);
            }}
          />
          <TextField
            autoFocus
            required
            margin="dense"
            id="todoDetails"
            name="todoDetails"
            label="تفاصيل المهمة"
            type="text"
            variant="standard"
            fullWidth
            value={InputDetails}
            onChange={(e) => {
              setInputDetails(e.target.value);
            }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleUpdateModalclose} color="info">
            الغاء
          </Button>
          <Button
            onClick={() => {
              handleUpdate();
            }}
            color="success"
            autoFocus
          >
            تعديل
          </Button>
        </DialogActions>
      </Dialog>
      {/* ------Update Modal ------*/}
      <Container
        maxWidth="lg"
        style={{
          display: "flex",
          justifyContent: "center",
          maxHeight: "80vh",
          marginTop: "15px",
          direction: "rtl",
        }}
      >
        <div style={{ width: "600px" }}>
          <Card
            variant="outlined"
            style={{
              overflow: "auto",
              maxHeight: "80vh",
            }}
          >
            <CardContent
              style={{
                width: "94%",
                display: "flex",
                // justifyContent: "center",
                alignItems: "center",
                flexDirection: "column",
              }}
            >
              <Typography variant="h2" gutterBottom>
                مهامي
              </Typography>
              {/* Todo Action Button Add */}
              <div style={{ width: "95%" }}>
                <Grid container spacing={2}>
                  <Grid
                    size={8}
                    display="flex"
                    marginTop="15px"
                    alignContent="center"
                  >
                    <TextField
                      style={{ width: "100%", height: "100%" }}
                      id="outlined-basic"
                      label="اضافة مهمة جديده"
                      variant="outlined"
                      value={titleInput}
                      onChange={(e) => {
                        setTitleInput(e.target.value);
                      }}
                    />
                  </Grid>
                  <Grid size={4}>
                    <Button
                      onClick={() => {
                        handleAddClick();
                      }}
                      style={{
                        width: "100%",
                        height: "80%",
                        marginTop: "15px",
                      }}
                      variant="contained"
                    >
                      اضافة مهمة جديده
                    </Button>
                  </Grid>
                </Grid>
              </div>
              {/* ------ Todo Action Button Add ------ */}
              <hr width="100%"></hr>
              {/* Fillter Buttons*/}
              <ToggleButtonGroup
                value={filter}
                onChange={changeDisplayType}
                aria-label="text alignment"
                style={{ direction: "ltr" }}
              >
                <ToggleButton
                  sx={{ borderRadius: "4px" }}
                  value="notDone"
                  disabled={filter === "notDone"}
                >
                  غير المنجز
                </ToggleButton>
                <ToggleButton
                  sx={{
                    borderRadius: "4px",
                  }}
                  value="done"
                  disabled={filter === "done"}
                >
                  المنجز
                </ToggleButton>
                <ToggleButton
                  sx={{
                    borderRadius: "4px",
                  }}
                  value="all"
                  disabled={filter === "all"}
                >
                  الكل
                </ToggleButton>
              </ToggleButtonGroup>
              {/* ---------------- Fillter Buttons ------------ */}

              {/* Todos  */}
              <div style={{ width: "95%" }}>{todosJsx}</div>
              {/* ------- Todos ---------- */}
            </CardContent>
          </Card>
        </div>
      </Container>
    </>
  );
}
