import React from 'react'
import { IoIosStar } from "react-icons/io";

const Star = ({className}) => {
  return (
    <>
    <div className={`flex items-center text-yellow-500 gap-x-1 ${className}`}>
        <IoIosStar/>
        <IoIosStar/>
        <IoIosStar/>
        <IoIosStar/>
        <IoIosStar/>
    </div>
    </>
  )
}

export default Star