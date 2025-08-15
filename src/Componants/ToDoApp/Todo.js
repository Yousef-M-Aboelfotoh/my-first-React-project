import Card from "@mui/material/Card";
import IconButton from "@mui/material/IconButton";
import CardContent from "@mui/material/CardContent";
import { Typography } from "@mui/material";
import Grid from "@mui/material/Grid";
import CheckIcon from "@mui/icons-material/Check";
import DoneAllIcon from "@mui/icons-material/DoneAll";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { useToast } from "../Context/ToastContext";
import { useTodosDispatch } from "../Context/TodosContext";
export default function Todo({ todo, id, showDelete, showUpdate }) {
  // const { todos, setTodos } = useContext(TodosContext);
  const { ShowHideToast } = useToast();

  const dispatch = useTodosDispatch();
  // check
  function handleCheckClick(id) {
    dispatch({
      type: "check",
      payload: {
        id: id,
      },
    });
    ShowHideToast("تم التعديل ");
  }
  // delete
  function handleDeleteClick() {
    showDelete(todo);
  }

  // update
  function handleUpdateClick() {
    showUpdate(todo);
  }

  return (
    <>
      <Card
        className="todoCard"
        sx={
          todo.isCompleted
            ? { background: "#283593", color: "white", marginTop: "10px" }
            : { background: "#a83636", color: "white", marginTop: "10px" }
        }
      >
        <CardContent>
          <Grid container spacing={2}>
            <Grid
              display={"flex"}
              flexDirection={"column"}
              flexWrap={"wrap"}
              size={8}
            >
              <Typography
                sx={todo.isCompleted ? { textDecoration: "line-through" } : {}}
                variant="p"
                gutterBottom
                maxWidth={"100%"}
              >
                {todo.title}
              </Typography>

              <Typography width={"100%"} variant="p" gutterBottom>
                {todo.details}
              </Typography>
            </Grid>
            {/* action button */}

            <Grid
              size={4}
              display="flex"
              marginTop="15px"
              alignContent="center"
              justifyContent="space-around"
            >
              <IconButton
                className="iconButton"
                style={{
                  color: "#8bc34a",
                  backgroundColor: "white",
                  border: "solid #8bc34a 3px",
                }}
                onClick={() => {
                  handleCheckClick(id);
                }}
              >
                {todo.isCompleted ? <DoneAllIcon /> : <CheckIcon />}
              </IconButton>
              <IconButton
                className="iconButton"
                style={{
                  color: "#1784aa",
                  backgroundColor: "white",
                  border: "solid #1784aa 3px",
                }}
                onClick={handleUpdateClick}
              >
                <EditIcon />
              </IconButton>
              <IconButton
                className="iconButton"
                style={{
                  color: "rgb(141, 47, 47)",
                  backgroundColor: "white",
                  border: "solid rgb(141, 47, 47) 3px",
                }}
                onClick={handleDeleteClick}
              >
                <DeleteIcon />
              </IconButton>
            </Grid>
            {/* --------------action button------------- */}
          </Grid>
        </CardContent>
      </Card>
    </>
  );
}
