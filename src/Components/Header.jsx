import React from 'react'
import { FaSignOutAlt, FaUserCircle } from 'react-icons/fa'
import { Link, Outlet, useNavigate } from 'react-router-dom'
import useLocalStorage from '../Hooks/UseLocalStorageHook'

const Header = () => {

    const [isLogedIn, setIsLogedIn] = useLocalStorage("isLogedIn", false)
    const [userName, setUserName] = useLocalStorage('userName', '')
    const [fullName, setFullName] = useLocalStorage('fullNmae', '')
    const Navigate = useNavigate();

    function logOutHandler() {
        setIsLogedIn(false)
        setUserName('')
        setFullName('')
        Navigate('/Login')
    }


    return (

        < div className='flex w-screen' >
            <div className='w-96 flex flex-col justify-between h-screen gap-5 p-5 py-10 sticky right-0 top-0'>
                <div className=''>
                    <div className='text-2xl text-center mb-10'>
                        آسان تسک
                    </div>
                    <div className='flex flex-col gap-5'>
                        <Link to='/UserPanel/Projects' className='hover:bg-gray-100 p-3 rounded-xl transition-colors'>پروژه ها</Link>
                        <Link to='/UserPanel/Tasks' className='hover:bg-gray-100 p-3 rounded-xl transition-colors'>تسک ها</Link>
                        <Link to='/UserPanel/Report' className='hover:bg-gray-100 p-3 rounded-xl transition-colors'>گزارش</Link>
                    </div>
                </div>

                <div className='bg-[#615081] p-5 rounded-xl flex justify-between items-center text-white'>
                    <div className='flex items-center gap-2'>
                        <FaUserCircle className='text-3xl' />
                        <div className='text-xs'>{fullName}</div>
                    </div>
                    <button type='button' onClick={() => { logOutHandler() }}>
                        <FaSignOutAlt className='text-2xl' />
                    </button>
                </div>
            </div>


            <div className='p-5 w-full min-h-screen'>
                <div className='bg-[#EDEDED] w-full rounded-xl h-full'>
                    <Outlet />
                </div>
            </div>
        </div >
    )
}

export default Header
