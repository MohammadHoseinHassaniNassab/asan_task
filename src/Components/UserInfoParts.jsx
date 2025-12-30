import React from 'react'

const UserInfoParts = (props) => {
    return (
        <div className='flex justify-between gap-5'>
            <div>{props.property}</div>
            <div>{props.value}</div>
        </div>
    )
}

export default UserInfoParts
