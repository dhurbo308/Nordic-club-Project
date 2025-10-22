import React from 'react'

const Button = ({btnText, className}) => {
  return (
    <button className={`text-[15px] text-white font-condensed uppercase cursor-pointer ${className}`}>{btnText}</button>
  )
}

export default Button