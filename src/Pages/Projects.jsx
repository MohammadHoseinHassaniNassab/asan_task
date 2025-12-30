import React, { useState } from 'react'
import Modal from '@mui/material/Modal';
import Input from '../Components/Input';
import useLocalStorage from '../Hooks/UseLocalStorageHook';
import { FaRegTrashCan } from "react-icons/fa6";

const Projects = () => {

  const [openAddProjectModal, setOpenAddProjectModal] = useState(false);
  const handleOpenAddProjectModal = () => setOpenAddProjectModal(true);
  const handleCloseAddProjectModal = () => setOpenAddProjectModal(false);
  const [openEditProjectModal, setOpenEditProjectModal] = useState(false);
  const handleOpenEditProjectModal = () => setOpenEditProjectModal(true);
  const handleCloseEditProjectModal = () => setOpenEditProjectModal(false);
  const [projectName, setProjectName] = useState('');
  const [projectWorkerUserName, setProjectWorkerUserName] = useState('');
  const [projectWorkersUserName, setProjectWorkersUserName] = useState([]);
  const [users] = useLocalStorage('users')
  const [tasks,setTasks] = useLocalStorage('tasks')
  const [projects, setProjects] = useLocalStorage('projects', [])
  const [projectDescription, setProjectDescription] = useState('')
  const [lastProjectId, setLastProjectId] = useLocalStorage('lastProjectId', 1)
  const [userName] = useLocalStorage('userName')
  const [editingProjectId, setEditingProjectId] = useState(0);

  const deleteProject = (ID) => {
    let newProjects = projects.filter((project) => {
      return project.id != ID
    })
    let newTasks = tasks.filter((task) => {
      return task.taskProjectId != ID
    })
    setTasks(newTasks)
    setProjects(newProjects)
  }

  const setEditModalParams = (ID) => {
    projects.map((project) => {
      if (project.id == ID) {
        setProjectName(project.name)
        setProjectDescription(project.description)
        setProjectWorkersUserName(project.projectWorkers)
        setOpenEditProjectModal(true)
        setEditingProjectId(project.id)
      }
    })
  }

  const editProject = (ID) => {
    projects.map((project) => {
      if (project.id == ID) {
        project.name = projectName
        project.description = projectDescription
        project.projectWorkers = projectWorkersUserName
      }
    })
    setProjects(projects);
    setProjectName('')
    setProjectDescription('')
    setProjectWorkersUserName([])
  }

  const addProject = () => {
    if (projectName != '' & projectDescription != '') {
      projects.push({
        id: lastProjectId + 1,
        name: projectName,
        description: projectDescription,
        projectWorkers: projectWorkersUserName,
        projectManager: userName
      })
      setProjects(projects)
      setLastProjectId(lastProjectId + 1)
      setProjectName('')
      setProjectDescription('')
      setProjectWorkersUserName([])
    } else{
      alert('لطفا تمامی فیلد ها را پر کنید')
      return
    }
  }

  const deleteProjectWorker = (userNameToDelete) => {
    let newProjectWorkersUserName = projectWorkersUserName.filter((workerUserName) => {
      return workerUserName != userNameToDelete
    })

    setProjectWorkersUserName(newProjectWorkersUserName);
  }

  const addProjectWorker = () => {
    let isUserNameFound = false;
    let isUserNameRepetitive = false;
    if (!projectWorkerUserName) {
      alert('لطفا فیلد را پر کنید')
      return
    }

    if (projectWorkerUserName == userName) {
      alert('شما به عنوان مدیر پروژه به طور پیشفرض در پروژه هسنید')
      return
    }

    projectWorkersUserName.map((workerUserName) => {
      if (workerUserName == projectWorkerUserName) {
        isUserNameRepetitive = true
        return
      }
    })

    if (isUserNameRepetitive) {
      alert('نام کاربری تکراری است')
      return
    }

    users.map((user) => {
      if (user.userName == projectWorkerUserName) {
        projectWorkersUserName.push(projectWorkerUserName)
        setProjectWorkersUserName(projectWorkersUserName)
        setProjectWorkerUserName('')
        isUserNameFound = true
      }
    })

    if (!isUserNameFound) {
      alert('چنین نام کاربری یافت نشد')
      return
    }
  }

  return (
    <div className='p-5'>
      <div className='text-2xl mb-10'>صفحه پروژه ها</div>
      <div className='p-5 bg-white divide-y-2 rounded-xl mb-10'>
        <div className='table-rows'>
          <div>نام پروژه</div>
          <div>توضیحات پروژه</div>
          <div>مدیر پروژه</div>
          <div>اعضای تیم</div>
          <div>عملیات ها</div>
        </div>


        {
          projects.map((project) => {
            if (project.projectManager == userName) {
              return (
                <div className='table-rows'>
                  <div>{project.name}</div>
                  <div>{project.description}</div>
                  <div>{users.map((user) => {
                    if (project.projectManager == user.userName)
                      return user.fullName
                    return null
                  })}</div>
                  <div>{project.projectWorkers.map((worker) => {
                    return users.map((user) => {
                      if (worker == user.userName)
                        return user.fullName + ' , '
                      return null
                    })
                  })}</div>
                  <div className='flex gap-2'>
                    <button type='button' className='btn-primary' onClick={() => { setEditModalParams(project.id) }}>ویرایش پروژه</button>
                    <button type='button' className='btn-primary' onClick={() => { deleteProject(project.id) }}>حذف پروژه</button>
                  </div>
                </div>
              )
            } else {
              return project.projectWorkers.map((item) => {
                if (userName == item) {
                  return (
                    <div className='table-rows'>
                      <div>{project.name}</div>
                      <div>{project.description}</div>
                      <div>{users.map((user) => {
                        if (project.projectManager == user.userName)
                          return user.fullName
                        return null
                      })}</div>
                      <div>{project.projectWorkers.map((worker) => {
                        return users.map((user) => {
                          if (worker == user.userName)
                            return user.fullName + ' , '
                          return null
                        })
                      })}</div>
                    </div>
                  )
                }
                return null
              })
            }


          })
        }

      </div>


      <button type='button' className='btn-primary w-full' onClick={handleOpenAddProjectModal}>افزودن پروژه جدید</button>

      <Modal
        open={openAddProjectModal}
        onClose={handleCloseAddProjectModal}
        className='flex items-center justify-center'
      >
        <div className='bg-white rounded-xl p-5 flex flex-col gap-5'>
          <div className='text-2xl'>افزودن پروژه</div>

          <div className='flex flex-col'>
            <label className=''>نام پروژه : </label>
            <div className='flex gap-2 items-center'>
              <Input type="text" classNames='outline-none rounded-xl p-2 bg-[#e0e0e6] flex-grow' value={projectName} onChangValueHandler={setProjectName} />
            </div>
          </div>

          <div className='flex flex-col'>
            <label className=''>توضیحات پروژه : </label>
            <div className='flex gap-2 items-center'>
              <Input type="text" classNames='outline-none rounded-xl p-2 bg-[#e0e0e6] flex-grow' value={projectDescription} onChangValueHandler={setProjectDescription} />
            </div>
          </div>

          <div className='flex flex-col'>
            <label className=''>اعضای پروژه : </label>
            <div className='text-xs'>نام کاربری افراد را وارد کنید و افزودن کاربر را بزنید</div>
            <div className='flex gap-2 items-center'>
              <Input type="text" classNames='outline-none rounded-xl p-2 bg-[#e0e0e6] flex-grow' value={projectWorkerUserName} onChangValueHandler={setProjectWorkerUserName} placeholder='نام کاربری' />
              <button type='button' className='btn-primary !p-2' onClick={addProjectWorker}>افزودن کاربر</button>
            </div>
            <div className='bg-[#e0e0e6] w-full p-5 rounded-xl mt-2'>
              {projectWorkersUserName.map(workerUserName => {
                return users.map(user => {
                  if (user.userName == workerUserName) {
                    return <div className='flex justify-between items-center'>
                      <div>{user.fullName}</div>
                      <button type='button' onClick={() => { deleteProjectWorker(user.userName) }}>
                        <FaRegTrashCan />
                      </button>
                    </div>
                  }
                  return null
                })
              })}
            </div>
          </div>

          <button className='btn-primary !p-2' onClick={() => { addProject() }}>افزودن پروژه</button>
        </div>
      </Modal>

      <Modal
        open={openEditProjectModal}
        onClose={handleCloseEditProjectModal}
        className='flex items-center justify-center'
      >
        <div className='bg-white rounded-xl p-5 flex flex-col gap-5'>
          <div className='text-2xl'>افزودن پروژه</div>

          <div className='flex flex-col'>
            <label className=''>نام پروژه : </label>
            <div className='flex gap-2 items-center'>
              <Input type="text" classNames='outline-none rounded-xl p-2 bg-[#e0e0e6] flex-grow' value={projectName} onChangValueHandler={setProjectName} />
            </div>
          </div>

          <div className='flex flex-col'>
            <label className=''>توضیحات پروژه : </label>
            <div className='flex gap-2 items-center'>
              <Input type="text" classNames='outline-none rounded-xl p-2 bg-[#e0e0e6] flex-grow' value={projectDescription} onChangValueHandler={setProjectDescription} />
            </div>
          </div>

          <div className='flex flex-col'>
            <label className=''>اعضای پروژه : </label>
            <div className='text-xs'>نام کاربری افراد را وارد کنید و افزودن کاربر را بزنید</div>
            <div className='flex gap-2 items-center'>
              <Input type="text" classNames='outline-none rounded-xl p-2 bg-[#e0e0e6] flex-grow' value={projectWorkerUserName} onChangValueHandler={setProjectWorkerUserName} placeholder='نام کاربری' />
              <button type='button' className='btn-primary !p-2' onClick={addProjectWorker}>افزودن کاربر</button>
            </div>
            <div className='bg-[#e0e0e6] w-full p-5 rounded-xl mt-2'>
              {projectWorkersUserName.map(workerUserName => {
                return users.map(user => {
                  if (user.userName == workerUserName) {
                    return <div className='flex justify-between items-center'>
                      <div>{user.fullName}</div>
                      <button type='button' onClick={() => { deleteProjectWorker(user.userName) }}>
                        <FaRegTrashCan />
                      </button>
                    </div>
                  }
                  return null
                })
              })}
            </div>
          </div>

          <button className='btn-primary !p-2' onClick={() => { editProject(editingProjectId) }}>ثبت تغییرات</button>
        </div>
      </Modal>
    </div>
  )
}

export default Projects