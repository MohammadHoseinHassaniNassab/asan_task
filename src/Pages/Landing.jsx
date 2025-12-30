import React from 'react'
import { Link } from 'react-router-dom'

const Landing = () => {
    return (
        <div className='w-screen h-screen flex items-center justify-center flex-col bg-primary'>
            <div className='flex items-center justify-center flex-col'>
                <div className='text-4xl text-center'>
                    به <span className='text-[#3f3350]'>آسان تسک</span> خوش آمدید
                    <br />
                    آسان تسک همراه شما در کار
                </div>
                <div className='flex mt-5 gap-5'>
                    <Link to={'/Login'} className='btn-primary !px-7' >
                        ورود
                    </Link>
                    <Link to={'/Register'} className='btn-primary' >
                        ثبت نام
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default Landing
