
import {Tascard} from './tascard'
import React from 'react'
import { useContext } from 'react'
import { TaskContext } from './context/taskContext'

function TaskList() {

  const { tasks } = useContext(TaskContext)

if (tasks.length==0){
  return <h1>no hay nombres  aun ⚠️ </h1>

}
return(
<div>{tasks.map((tasks)=>(
  <Tascard key={tasks.id} tasks={tasks} />

))}</div>

)
}
export default TaskList
