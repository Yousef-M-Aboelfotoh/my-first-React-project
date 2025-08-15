import { createContext, useState, useContext } from "react";
import MySnackBar from "../ToDoApp/MySnackBar";

const ToastContext = createContext({});

export const ToastProvider = ({ children }) => {
  // snack bar
  const [open, setOpen] = useState(false);
  const [msg, setMsg] = useState("");
  function ShowHideToast(Msg) {
    setOpen(true);
    setMsg(Msg);
    setTimeout(() => {
      setOpen(false);
      setMsg("");
    }, 2000);
  }
  return (
    <ToastContext.Provider value={{ ShowHideToast }}>
      <MySnackBar open={open} Msg={msg} />
      {children}
    </ToastContext.Provider>
  );
};
export const useToast = () => {
  return useContext(ToastContext);
};
