
import ReactDOM from "react-dom/client";
import App from "./App";
import { TaskContextProvider } from "./components/context/taskContext";
import { TaskContext } from "./components/context/taskContext";
ReactDOM.createRoot(document.getElementById("root")).render(
  <TaskContextProvider>
      <App />
  </TaskContextProvider>  
);
