import { v4 as uuidv4 } from "uuid";

export default function todoReducer(currentTodos, action) {
  switch (action.type) {
    case "add":
      // eslint-disable-next-line no-lone-blocks
      {
        if (action.payload.title !== "") {
          const newTodo = {
            id: uuidv4(),
            title: action.payload.title,
            details: "",
            isCompleted: false,
          };
          // local storage
          let updatedData = [...currentTodos, newTodo];
          localStorage.setItem("todos", JSON.stringify(updatedData));
          return updatedData;
        }
      }
      break;
    case "delete": {
      const deletedTodos = currentTodos.filter((t) => {
        return t.id !== action.payload.id;
      });
      localStorage.setItem("todos", JSON.stringify(deletedTodos));
      return deletedTodos;
    }

    case "update": {
      const updatedTodos = currentTodos.map((t) => {
        return t.id === action.payload.id
          ? {
              ...t,
              title: action.payload.title,
              details: action.payload.details,
            }
          : t;
      });
      localStorage.setItem("todos", JSON.stringify(updatedTodos));
      return updatedTodos;
    }
    case "check": {
      const newTodos = currentTodos.map((t) => {
        return t.id === action.payload.id
          ? { ...t, isCompleted: !t.isCompleted }
          : t;
      });
      localStorage.setItem("todos", JSON.stringify(newTodos));
      return newTodos;
    }

    case "get": {
      const data = JSON.parse(localStorage.getItem("todos"));
      if (data) {
        return data;
      } else {
        return currentTodos;
      }
    }
    default: {
      throw Error("UnKnown Action" + action.type);
    }
  }
}
