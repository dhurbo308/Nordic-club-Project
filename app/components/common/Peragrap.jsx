import React from 'react'

const Peragrap = ({peraText, className}) => {
  return (
    <p className={`text-[15px] font-barlow ${className}`} >{peraText}</p>
  )
}

export default Peragrap