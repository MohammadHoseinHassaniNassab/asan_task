import React, { useState } from 'react'
import { MdLockOutline } from "react-icons/md";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { BiUserCircle } from 'react-icons/bi'
import Input from '../Components/Input';
import { Link, useNavigate } from 'react-router-dom';
import useLocalStorage from '../Hooks/UseLocalStorageHook';

const Login = () => {

    const [userNameInputValue, setUserNameInputValue] = useState('');
    const [passwordInputValue, setPasswordInputValue] = useState('');
    const [passwordInputType, serPasswordInputType] = useState(true);
    const [users] = useLocalStorage("users", []);
    const [isLogedIn, setIsLogedIn] = useLocalStorage("isLogedIn", false)
    const [userName, setUserName] = useLocalStorage('userName', '')
    const [fullName, setFullName] = useLocalStorage('fullNmae', '')
    const Navigate = useNavigate();


    if (isLogedIn) {
        () => {
            Navigate('/UserPanel/Projects')

        }
    }

    function loginHandler() {
        let isUserFound = false;

        if (!userNameInputValue & !passwordInputValue) {
            alert('لطفا تمامی فیلد ها را پر کنید')
            return
        }

        users.map((user) => {
            if (user.userName == userNameInputValue & user.password == passwordInputValue) {
                setIsLogedIn(true)
                setUserName(user.userName)
                setFullName(user.fullName)
                Navigate('/UserPanel/Projects')
                isUserFound = true;
            }
        })

        if (!isUserFound) {
            alert('کاربری با همچین مشخصاتی یافت نشد !')
            return
        }
    }

    return (
        <div className='w-screen h-screen flex items-center justify-center flex-col bg-primary'>
            <div className='flex flex-col bg-white p-10 rounded-xl shadow-3xl gap-5'>

                <div className='font-bold text-3xl flex items-center justify-between'>
                    <div className='flex items-center'>
                        <span>ورود</span>
                    </div>


                    {/* <img src='public/logo/logo_type.png' className='w-10' /> */}
                    <div className='flex gap-1'>
                        <div className='h-2 w-2 bg-green-800 rounded-full'></div>
                        <div className='h-2 w-2 bg-yellow-600 rounded-full'></div>
                        <div className='h-2 w-2 bg-red-600 rounded-full'></div>
                    </div>
                </div>

                <div className='flex flex-col'>
                    <label className=''>نام کاربری : </label>
                    <div className='flex gap-2 items-center'>
                        <Input type="text" classNames='outline-none rounded-xl p-2 bg-[#e0e0e6] flex-grow' value={userNameInputValue} onChangValueHandler={setUserNameInputValue} />
                        <BiUserCircle className='text-4xl  bg-[#e0e0e6] p-1 rounded-xl' />
                    </div>
                </div>

                <div className='flex flex-col'>
                    <label className=''>کلمه عبور : </label>
                    <div className='flex gap-2 items-center'>
                        <div className='rounded-xl p-2 bg-[#e0e0e6] flex-grow flex items-center'>
                            <Input type={passwordInputType ? 'password' : 'text'} classNames='outline-none  bg-[#e0e0e6]' value={passwordInputValue} onChangValueHandler={setPasswordInputValue} />
                            <div className='cursor-pointer' onClick={() => { serPasswordInputType(!passwordInputType) }}>
                                {passwordInputType ? <FaEyeSlash /> : <FaEye />}
                            </div>
                        </div>
                        <MdLockOutline className='text-4xl  bg-[#e0e0e6] p-1 rounded-xl' />
                    </div>
                </div>

                <Link to={'/Register'} className='underline text-blue-700 text-xs font-light'>اگر حساب کاربری دارید ثبت نام کنید </Link>

                <div className='flex justify-center items-center'>
                    <button type='button' className='btn-primary w-full !p-2' onClick={() => { loginHandler() }}>
                        ورود
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Login
