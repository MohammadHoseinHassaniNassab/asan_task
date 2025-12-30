import React from 'react'

const Input = (props) => {
  return (
    <input type={props.type} value={props.value} placeholder={props.placeholder} onChange={(event) => {props.onChangValueHandler(event.target.value)}} className={props.classNames} name={props.name}/>
  )
}

export default Input
