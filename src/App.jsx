
import React from "react";
import TaskForm from "./components/taskform";
import TaskList from "./components/TaskList";
function App() {

  

  

  return(
    <>
      {/* 
        Enviamos la función al formulario.
        El hijo podrá crear tareas usando createTask
      */}
      <TaskForm/>

      {/* 
        Enviamos la lista de tareas
        para que este componente las muestre
      */}
      <TaskList/>
    </>
      );

    }
export default App;