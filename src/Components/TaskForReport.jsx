import React from 'react'
import useLocalStorage from '../Hooks/UseLocalStorageHook'

const TaskForReport = (props) => {
    let project = props.project
    let task = props.task

    const [users] = useLocalStorage('users')

    let color = task.taskStatus == 1 ? 'bg-green-500' : task.taskStatus == 2 ? 'bg-yellow-400' : task.taskStatus == 3 ? 'bg-red-500' : null;

    return (
        <div className={'flex flex-col gap-2 rounded-xl p-5 ' + color} >

            <div>
                <span>نام پروژه : </span>
                <span>{project.name}</span>
            </div>
            <div>
                <span>نام تسک : </span>
                <span>{task.taskName}</span>
            </div>
            <div>
                <span>نوع تسک : </span>
                <span>{task.taskType == 1 ? 'ویژگی' : task.taskType == 2 ? 'باگ' : task.taskType == 3 ? 'عمومی' : null}</span>
            </div>
            <div>
                <span>اولویت : </span>
                <span>
                    {task.taskPeriority == 1 ? "خیلی مهم" : task.taskPeriority == 2 ? "کمی مهم" : task.taskPeriority == 3 ? 'عادی' : task.taskPeriority == 4 ? 'کمی بی اهمیت' : task.taskPeriority == 5 ? 'خیلی بی اهمیت' : null}
                </span>
            </div>
            <div>
                <span>زمان سپری شده : </span>
                <span>{task.taskElapsedTime}</span>
                <span> ساعت </span>
            </div>
            <div>
                <span>وضعیت : </span>
                <span>{task.taskStatus == 1 ? 'تکمل شده' : task.taskStatus == 2 ? 'در حال انجام' : task.taskStatus == 3 ? 'شروع نشده' : null}</span>
            </div>
            <div>
                <span>انجام دهنده : </span>
                <span>{users.map((user) => {
                    if (user.userName == task.taskAssignesTo) {
                        return user.fullName;
                    }
                })}</span>
            </div>
            <div>
                <span>ضرب الاجل : </span>
                <span>{task.taskDeadline}</span>
            </div>

            {task.taskType == 1 ? <div>
                <span>زمان تخمینی : </span>
                <span>{task.taskEstmateTime}</span>
            </div> : null}

            {task.taskType == 2 ? <div>
                <span>دشواری : </span>
                <span>{task.taskSeverity == 1 ? 'آسان' : task.taskSeverity == 2 ? 'متوسط' : task.taskSeverity == 3 ? 'سخت' : null}</span>
            </div> : null}

            {task.taskType == 3 ? <div>
                <span>کاربر بازبین : </span>
                <span>{users.map((user) => {
                    if (task.taskReviwer == user.userName) {
                        return user.fullName
                    }
                })}</span>
            </div> : null}
        </div>
    )
}

export default TaskForReport
