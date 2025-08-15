import { createContext } from "react";
// create the context (provider)
export const LoanInputContexts = createContext({
  LableTitle: "",
  HandleChange: null,
  InputValue: null,
});
