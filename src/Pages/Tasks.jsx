import React, { useState } from 'react'
import Task from '../Components/Task'
import { Modal } from '@mui/material'
import Input from '../Components/Input'
import Projects from './Projects'
import useLocalStorage from '../Hooks/UseLocalStorageHook'

const Tasks = () => {

  const [taskProjectId, setTaskProjectId] = useState(0)
  const [taskName, setTaskName] = useState('')
  const [taskType, setTaskType] = useState(0)
  const [taskPeriority, setTaskPeriority] = useState(0)
  const [taskElapsedTime, setTaskElapsedTime] = useState(0)
  const [taskStatus, setTaskStatus] = useState(0)
  const [taskAssignesTo, setTaskAssignedTo] = useState('')
  const [taskDeadline, setTaskDeadline] = useState('')
  const [taskEstmateTime, setTaskEstmateTime] = useState('')
  const [taskSeverity, setTaskSeverity] = useState('')
  const [taskReviewer, setTaskReviewer] = useState('')
  const [taskAssignedBy, setTaskAssignedBy] = useState('')
  const [taskIdToEdit, setTaskIdToEdit] = useState(0)


  const [openAddTaskModal, setOpenAddTaskModal] = useState(false);
  const handleOpenAddTaskModal = () => setOpenAddTaskModal(true);
  const handleCloseAddTaskModal = () => setOpenAddTaskModal(false);

  const [openEditTaskModal, setOpenEditTaskModal] = useState(false);
  const handleOpenEditTaskModal = () => setOpenEditTaskModal(true);
  const handleCloseEditTaskModal = () => setOpenEditTaskModal(false);

  const [projects] = useLocalStorage('projects')
  const [userName] = useLocalStorage('userName')
  const [fullName] = useLocalStorage('fullNmae')
  const [users] = useLocalStorage('users')
  const [tasks, setTasks] = useLocalStorage('tasks', []);
  const [lastTaskId, setLastTaskId] = useLocalStorage('lastTaskId', 1)

  const handleDeleteTask = (ID) => {
    let newTasks = tasks.filter((task) => { return task.taskId != ID })
    setTasks(newTasks);
  }

  const handleEditTask = (ID) => {
    tasks.map((task) => {
      if (task.taskId == ID) {
        setTaskIdToEdit(task.taskId)
        setTaskProjectId(task.taskProjectId)
        setTaskName(task.taskName)
        setTaskPeriority(task.taskPeriority)
        setTaskType(task.taskType)
        setTaskElapsedTime(task.taskElapsedTime)
        setTaskStatus(task.taskStatus)
        setTaskAssignedTo(task.taskAssignesTo)
        setTaskDeadline(task.taskDeadline)
        setTaskAssignedBy(task.taskAssignedBy)
        if (task.taskType == 1) {
          setTaskEstmateTime(task.taskEstmateTime)
        } else if (task.taskType == 2) {
          setTaskSeverity(task.taskSeverity)
        } else if (task.taskType == 3) {
          setTaskReviewer(task.taskReviwer)
        }


        handleOpenEditTaskModal()
      }
    })

  }

  const editTask = () => {
    if (!taskProjectId & !taskName & !taskType & !taskPeriority & !taskStatus & !taskAssignesTo) {
      alert('لطفا تمامی فیلد ها را پر کنید')
      return
    }

    tasks.map((task) => {
      if (task.taskId == taskIdToEdit) {
        task.taskProjectId = taskProjectId
        task.taskName = taskName
        task.taskPeriority = taskPeriority
        task.taskType = taskType
        task.taskElapsedTime = taskElapsedTime
        task.taskStatus = taskStatus
        task.taskAssignesTo = taskAssignesTo
        task.taskDeadline = taskDeadline

        if (task.taskType == 3)
          task.taskReviwer = taskReviewer;
        else if (task.taskType == 2)
          task.taskSeverity = taskSeverity;
        else if (task.taskType == 1)
          task.taskEstmateTime = taskEstmateTime;
      }

    })

    setTasks(tasks)

    setTaskProjectId(0)
    setTaskName('')
    setTaskPeriority(0)
    setTaskType(0)
    setTaskElapsedTime(0)
    setTaskStatus(0)
    setTaskAssignedTo('')
    setTaskDeadline('')
    setTaskReviewer('')
    setTaskSeverity(0)
    setTaskEstmateTime('')
    setTaskIdToEdit(0)

    handleCloseEditTaskModal()
  }

  const addTask = () => {
    if (taskProjectId == 0 | taskName == '' | taskType == 0 | taskPeriority == 0 | taskStatus == 0 | taskAssignesTo == '') {
      alert('لطفا تمامی فیلد ها را پر کنید')
      return
    }

    let newTask = {
      taskId: lastTaskId + 1,
      taskProjectId: taskProjectId,
      taskName: taskName,
      taskPeriority: taskPeriority,
      taskType: taskType,
      taskElapsedTime: taskElapsedTime,
      taskStatus: taskStatus,
      taskAssignesTo: taskAssignesTo,
      taskAssignedBy: userName,
      taskDeadline: taskDeadline,
    }

    if (newTask.taskType == 3)
      newTask['taskReviwer'] = taskReviewer;
    else if (newTask.taskType == 2)
      newTask['taskSeverity'] = taskSeverity;
    else if (newTask.taskType == 1)
      newTask['taskEstmateTime'] = taskEstmateTime;

    tasks.push(newTask)
    setTasks(tasks)
    setLastTaskId(lastTaskId + 1)

    setTaskProjectId(0)
    setTaskName('')
    setTaskPeriority(0)
    setTaskType(0)
    setTaskElapsedTime(0)
    setTaskStatus(0)
    setTaskAssignedTo('')
    setTaskDeadline('')
    setTaskReviewer('')
    setTaskSeverity(0)
    setTaskEstmateTime('')
  }

  return (
    <div className='p-5'>
      <div className='text-2xl mb-10'>صفحه تسک ها</div>
      <div className='text-xl mb-5'>تسک هایی که من تخصیص دادم </div>
      <div className='grid gap-5 grid-cols-3'>
        {tasks.map((task) => {
          if (task.taskAssignedBy == userName) {
            return <Task task={task} deleteHandler={handleDeleteTask} editHandler={handleEditTask} />
          }
        })}
      </div>

      <div className='text-xl mb-5 mt-16'>تسک هایی که به من تخصیص دادند </div>
      <div className='grid gap-5 grid-cols-3'>
        {tasks.map((task) => {
          if (task.taskAssignesTo == userName) {
            return <Task task={task} deleteHandler={handleDeleteTask} editHandler={handleEditTask} isAssignedToMe={true} />
          }
        })}
      </div>

      <div className='text-xl mb-5 mt-16'>تسک هایی که از ددلاین گذشته اند </div>
      <div className='grid gap-5 grid-cols-3'>
        {tasks.map((task) => {
          let now = new Date()
          let deadline = new Date(task.taskDeadline)
          if (deadline < now) {
            return <Task task={task} deleteHandler={handleDeleteTask} editHandler={handleEditTask} isAssignedToMe={true} />
          }
        })}
      </div>

      <button className='btn-primary w-full mt-5' onClick={handleOpenAddTaskModal}>افزودن تسک</button>

      <Modal
        open={openEditTaskModal}
        onClose={handleCloseEditTaskModal}
        className='flex items-center justify-center'
      >

        <div className='bg-white rounded-xl p-5 flex flex-col gap-5 max-h-screen overflow-scroll'>
          <div className='text-2xl'>افزودن تسک</div>

          {taskAssignedBy == userName ?
            <>
              <div className='flex flex-col'>
                <label className=''>نام پروژه تسک : </label>
                <div className='flex gap-2 items-center'>
                  <div className='bg-[#e0e0e6] rounded-xl p-2 w-full'>
                    <select onChange={(event) => { setTaskProjectId(event.target.value) }} value={taskProjectId} className='outline-none bg-inherit border-none w-full'>
                      <option value='0'>نام پروژه تسک را انتخاب کنید</option>
                      {
                        projects.map(project => {
                          if (project.projectManager == userName) {
                            return <option value={project.id}>{project.name}</option>
                          }
                        })
                      }
                    </select>
                  </div>
                </div>
              </div>

              <div className='flex flex-col'>
                <label className=''>نام تسک : </label>
                <div className='flex gap-2 items-center'>
                  <Input type="text" classNames='outline-none rounded-xl p-2 bg-[#e0e0e6] flex-grow' value={taskName} onChangValueHandler={setTaskName} />
                </div>
              </div>

              <div className='flex flex-col'>
                <label className=''>نوع تسک : </label>
                <div className='flex gap-2 items-center'>
                  <div className='bg-[#e0e0e6] rounded-xl p-2 w-full'>
                    <select onChange={(event) => { setTaskType(event.target.value) }} value={taskType} className='outline-none bg-inherit border-none w-full'>
                      <option value='0'>نوع تسک را انتخاب کنید</option>
                      <option value='1'>ویژگی</option>
                      <option value='2'>باگ</option>
                      <option value='3'>عمومی</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className='flex flex-col'>
                <label className=''>اولویت تسک : </label>
                <div className='flex gap-2 items-center'>
                  <div className='bg-[#e0e0e6] rounded-xl p-2 w-full'>
                    <select onChange={(event) => { setTaskPeriority(event.target.value) }} value={taskPeriority} className='outline-none bg-inherit border-none w-full'>
                      <option value='0'>اولویت تسک را انتخاب کنید</option>
                      <option value='1'>خیلی مهم</option>
                      <option value='2'>کمی مهم</option>
                      <option value='3'>عادی</option>
                      <option value='4'>کمی بی اهمیت</option>
                      <option value='5'>خیلی بی اهمیت</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className='flex flex-col'>
                <label className=''>زمان سپری شده تسک : <span className='text-xs'>(بر حسب ساعت)</span></label>
                <div className='flex gap-2 items-center'>
                  <Input type="text" classNames='outline-none rounded-xl p-2 bg-[#e0e0e6] flex-grow' value={taskElapsedTime} onChangValueHandler={setTaskElapsedTime} />
                </div>
              </div>

              <div className='flex flex-col'>
                <label className=''>وضعیت تسک : </label>
                <div className='flex gap-2 items-center'>
                  <div className='bg-[#e0e0e6] rounded-xl p-2 w-full'>
                    <select onChange={(event) => { setTaskStatus(event.target.value) }} value={taskStatus} className='outline-none bg-inherit border-none w-full'>
                      <option value='0'>وضعیت تسک را انتخاب کنید</option>
                      <option value='1'>تکمیل شده</option>
                      <option value='2'>در حال انجام</option>
                      <option value='3'>شروع نشده</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className='flex flex-col'>
                <label className=''>انجام دهنده تسک : </label>
                <div className='flex gap-2 items-center'>
                  <div className='bg-[#e0e0e6] rounded-xl p-2 w-full'>
                    <select onChange={(event) => { setTaskAssignedTo(event.target.value) }} value={taskAssignesTo} className='outline-none bg-inherit border-none w-full'>
                      <option value='0'>انجام دهنده تسک را انتخاب کنید</option>
                      <option value={userName}>{fullName}</option>
                      {
                        projects.map((project) => {
                          if (project.id == taskProjectId) {
                            return project.projectWorkers.map((workerName) => {
                              return users.map((user) => {
                                if (user.userName == workerName) {
                                  return <option value={workerName}>{user.fullName}</option>
                                }
                              })
                            })
                          }
                        })
                      }
                    </select>
                  </div>
                </div>
              </div>

              <div className='flex flex-col'>
                <label className=''>ضرب الاجل تسک : </label>
                <div className='flex gap-2 items-center'>
                  <Input type="date" classNames='outline-none rounded-xl p-2 bg-[#e0e0e6] flex-grow' value={taskDeadline} onChangValueHandler={setTaskDeadline} />
                </div>
              </div>

              {
                taskType == 3 ?
                  <div className='flex flex-col'>
                    <label className=''>شناشه شخص بازبین تسک : </label>
                    <div className='flex gap-2 items-center'>

                      <div className='bg-[#e0e0e6] rounded-xl p-2 w-full'>
                        <select onChange={(event) => { setTaskReviewer(event.target.value) }} value={taskReviewer} className='outline-none bg-inherit border-none w-full'>
                          <option value='0'> شخص بازبین تسک را انتخاب کنید</option>
                          <option value={userName}>{fullName}</option>
                          {
                            projects.map((project) => {
                              if (project.id == taskProjectId) {
                                return project.projectWorkers.map((workerName) => {
                                  return users.map((user) => {
                                    if (user.userName == workerName) {
                                      return <option value={workerName}>{user.fullName}</option>
                                    }
                                  })
                                })
                              }
                            })
                          }
                        </select>
                      </div>
                    </div>
                  </div>
                  : null
              }

              {
                taskType == 1 ? <div className='flex flex-col'>
                  <label className=''>زمان تخمینی انجام تسک : </label>
                  <div className='flex gap-2 items-center'>
                    <Input type="text" classNames='outline-none rounded-xl p-2 bg-[#e0e0e6] flex-grow' value={taskEstmateTime} onChangValueHandler={setTaskEstmateTime} />
                  </div>
                </div> : null
              }

              {
                taskType == 2 ? <div className='flex flex-col'>
                  <label className=''>شدت سختی تسک : </label>
                  <div className='flex gap-2 items-center'>
                    <div className='bg-[#e0e0e6] rounded-xl p-2 w-full'>
                      <select value={taskSeverity} onChange={(event) => { setTaskSeverity(event.target.value) }} className='outline-none bg-inherit border-none w-full'>
                        <option value="1">آسان</option>
                        <option value="2">متوسط</option>
                        <option value="3">سخت</option>
                      </select>
                    </div>
                  </div>
                </div> : null
              }
            </>

            :
            <>
                <div className='flex flex-col'>
                  <label className=''>زمان سپری شده تسک : <span className='text-xs'>(بر حسب ساعت)</span></label>
                  <div className='flex gap-2 items-center'>
                    <Input type="text" classNames='outline-none rounded-xl p-2 bg-[#e0e0e6] flex-grow' value={taskElapsedTime} onChangValueHandler={setTaskElapsedTime} />
                  </div>
                </div>

                <div className='flex flex-col'>
                  <label className=''>وضعیت تسک : </label>
                  <div className='flex gap-2 items-center'>
                    <div className='bg-[#e0e0e6] rounded-xl p-2 w-full'>
                      <select onChange={(event) => { setTaskStatus(event.target.value) }} value={taskStatus} className='outline-none bg-inherit border-none w-full'>
                        <option value='0'>وضعیت تسک را انتخاب کنید</option>
                        <option value='1'>تکمیل شده</option>
                        <option value='2'>در حال انجام</option>
                        <option value='3'>شروع نشده</option>
                      </select>
                    </div>
                  </div>
                </div>
            </>

          }
          <button className='btn-primary !p-2' onClick={() => { editTask() }}>ثبت تغیرات</button>
        </div>
      </Modal>

      <Modal
        open={openAddTaskModal}
        onClose={handleCloseAddTaskModal}
        className='flex items-center justify-center'
      >

        <div className='bg-white rounded-xl p-5 flex flex-col gap-5 max-h-screen overflow-scroll'>
          <div className='text-2xl'>افزودن تسک</div>

          <div className='flex flex-col'>
            <label className=''>نام پروژه تسک : </label>
            <div className='flex gap-2 items-center'>
              <div className='bg-[#e0e0e6] rounded-xl p-2 w-full'>
                <select onChange={(event) => { setTaskProjectId(event.target.value) }} value={taskProjectId} className='outline-none bg-inherit border-none w-full'>
                  <option value='0'>نام پروژه تسک را انتخاب کنید</option>
                  {
                    projects.map(project => {
                      if (project.projectManager == userName) {
                        return <option value={project.id}>{project.name}</option>
                      }
                    })
                  }
                </select>
              </div>
            </div>
          </div>

          <div className='flex flex-col'>
            <label className=''>نام تسک : </label>
            <div className='flex gap-2 items-center'>
              <Input type="text" classNames='outline-none rounded-xl p-2 bg-[#e0e0e6] flex-grow' value={taskName} onChangValueHandler={setTaskName} />
            </div>
          </div>

          <div className='flex flex-col'>
            <label className=''>نوع تسک : </label>
            <div className='flex gap-2 items-center'>
              <div className='bg-[#e0e0e6] rounded-xl p-2 w-full'>
                <select onChange={(event) => { setTaskType(event.target.value) }} value={taskType} className='outline-none bg-inherit border-none w-full'>
                  <option value='0'>نوع تسک را انتخاب کنید</option>
                  <option value='1'>ویژگی</option>
                  <option value='2'>باگ</option>
                  <option value='3'>عمومی</option>
                </select>
              </div>
            </div>
          </div>

          <div className='flex flex-col'>
            <label className=''>اولویت تسک : </label>
            <div className='flex gap-2 items-center'>
              <div className='bg-[#e0e0e6] rounded-xl p-2 w-full'>
                <select onChange={(event) => { setTaskPeriority(event.target.value) }} value={taskPeriority} className='outline-none bg-inherit border-none w-full'>
                  <option value='0'>اولویت تسک را انتخاب کنید</option>
                  <option value='1'>خیلی مهم</option>
                  <option value='2'>کمی مهم</option>
                  <option value='3'>عادی</option>
                  <option value='4'>کمی بی اهمیت</option>
                  <option value='5'>خیلی بی اهمیت</option>
                </select>
              </div>
            </div>
          </div>

          <div className='flex flex-col'>
            <label className=''>زمان سپری شده تسک : <span className='text-xs'>(بر حسب ساعت)</span></label>
            <div className='flex gap-2 items-center'>
              <Input type="text" classNames='outline-none rounded-xl p-2 bg-[#e0e0e6] flex-grow' value={taskElapsedTime} onChangValueHandler={setTaskElapsedTime} />
            </div>
          </div>

          <div className='flex flex-col'>
            <label className=''>وضعیت تسک : </label>
            <div className='flex gap-2 items-center'>
              <div className='bg-[#e0e0e6] rounded-xl p-2 w-full'>
                <select onChange={(event) => { setTaskStatus(event.target.value) }} value={taskStatus} className='outline-none bg-inherit border-none w-full'>
                  <option value='0'>وضعیت تسک را انتخاب کنید</option>
                  <option value='1'>تکمیل شده</option>
                  <option value='2'>در حال انجام</option>
                  <option value='3'>شروع نشده</option>
                </select>
              </div>
            </div>
          </div>

          <div className='flex flex-col'>
            <label className=''>انجام دهنده تسک : </label>
            <div className='flex gap-2 items-center'>
              <div className='bg-[#e0e0e6] rounded-xl p-2 w-full'>
                <select onChange={(event) => { setTaskAssignedTo(event.target.value) }} value={taskAssignesTo} className='outline-none bg-inherit border-none w-full'>
                  <option value='0'>انجام دهنده تسک را انتخاب کنید</option>
                  <option value={userName}>{fullName}</option>
                  {
                    projects.map((project) => {
                      if (project.id == taskProjectId) {
                        return project.projectWorkers.map((workerName) => {
                          return users.map((user) => {
                            if (user.userName == workerName) {
                              return <option value={workerName}>{user.fullName}</option>
                            }
                          })
                        })
                      }
                    })
                  }
                </select>
              </div>
            </div>
          </div>

          <div className='flex flex-col'>
            <label className=''>ضرب الاجل تسک : </label>
            <div className='flex gap-2 items-center'>
              <Input type="date" classNames='outline-none rounded-xl p-2 bg-[#e0e0e6] flex-grow' value={taskDeadline} onChangValueHandler={setTaskDeadline} />
            </div>
          </div>

          {
            taskType == 3 ?
              <div className='flex flex-col'>
                <label className=''>شناشه شخص بازبین تسک : </label>
                <div className='flex gap-2 items-center'>

                  <div className='bg-[#e0e0e6] rounded-xl p-2 w-full'>
                    <select onChange={(event) => { setTaskReviewer(event.target.value) }} value={taskReviewer} className='outline-none bg-inherit border-none w-full'>
                      <option value='0'> شخص بازبین تسک را انتخاب کنید</option>
                      <option value={userName}>{fullName}</option>
                      {
                        projects.map((project) => {
                          if (project.id == taskProjectId) {
                            return project.projectWorkers.map((workerName) => {
                              return users.map((user) => {
                                if (user.userName == workerName) {
                                  return <option value={workerName}>{user.fullName}</option>
                                }
                              })
                            })
                          }
                        })
                      }
                    </select>
                  </div>
                </div>
              </div>
              : null
          }

          {
            taskType == 1 ? <div className='flex flex-col'>
              <label className=''>زمان تخمینی انجام تسک : </label>
              <div className='flex gap-2 items-center'>
                <Input type="text" classNames='outline-none rounded-xl p-2 bg-[#e0e0e6] flex-grow' value={taskEstmateTime} onChangValueHandler={setTaskEstmateTime} />
              </div>
            </div> : null
          }

          {
            taskType == 2 ? <div className='flex flex-col'>
              <label className=''>شدت سختی تسک : </label>
              <div className='flex gap-2 items-center'>
                <div className='bg-[#e0e0e6] rounded-xl p-2 w-full'>
                  <select value={taskSeverity} onChange={(event) => { setTaskSeverity(event.target.value) }} className='outline-none bg-inherit border-none w-full'>
                    <option value="1">آسان</option>
                    <option value="2">متوسط</option>
                    <option value="3">سخت</option>
                  </select>
                </div>
              </div>
            </div> : null
          }
          <button className='btn-primary !p-2' onClick={() => { addTask() }}>افزودن تسک</button>
        </div>
      </Modal>
    </div>
  )
}

export default Tasks
