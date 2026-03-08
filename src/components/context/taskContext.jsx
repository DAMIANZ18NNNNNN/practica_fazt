/* eslint-disable react-hooks/set-state-in-effect */
import {useState,useEffect,createContext } from "react";
import {tasks as data} from '../data/tasks'
// eslint-disable-next-line react-refresh/only-export-components
export  const TaskContext=createContext();
export function TaskContextProvider({children}){
const [tasks, setTasks] = useState([]);
// Función para agregar una nueva tarea
  function createTask(task){
    // ...tasks copia las tareas existentes
    // luego agrega la nueva al final
    setTasks([...tasks,{
      nombre:task.title,
      id:Date.now(),
      apellido:task.apellido

    }])
  
  }
  // 🔹 useSTATE: guarda todas las tareas
  // tasks → lista actual
  // setTasks → función para actualizarla
  
  // 🔹 Se ejecuta SOLO cuando inicia la app
  // carga las tareas iniciales desde tasks.js
  useEffect(() => {
     setTasks(data)
  }, []);

    function deletetask(taskId){
    setTasks(tasks.filter(task=>task.id!==taskId))
  }

    return (
        
        <TaskContext.Provider value={{
            tasks,
        createTask,
        deletetask,
        }} >
      {children}
        </TaskContext.Provider>
    )
}


