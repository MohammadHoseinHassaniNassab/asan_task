import React from 'react'
import Task from '../Components/Task'
import useLocalStorage from '../Hooks/UseLocalStorageHook'
import TaskForReport from '../Components/TaskForReport'

const Report = () => {
  const [tasks] = useLocalStorage('tasks')
  const [userName] = useLocalStorage('userName')
  const [projects] = useLocalStorage('projects')
  const [users] = useLocalStorage('users')

  return (
    <div className='p-5'>
      <div className='text-2xl mb-10'>صفحه تسک ها</div>
      <div className='grid gap-5 grid-cols-3'>
        {/* {tasks.map((task) => {
          if (task.taskAssignedBy == userName) {
            return <Task task={task} deleteHandler={handleDeleteTask} editHandler={handleEditTask} />
          } */}

        {
          projects.map((project) => {
            return tasks.map((task) => {
              if (project.id == task.taskProjectId) {
                return (<TaskForReport project={project} task={task}/>)
              }
            })
          })
        }

      </div>
    </div>
  )
}

export default Report
