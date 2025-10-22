import React from 'react'
import Heading from './Heading'

const Title = ({titleText, className}) => {
  return (
    <>
    <Heading className={`text-2xl lg:text-[46px] font-gilda ${className}`} text={titleText} as={'h3'}/>
    </>
  )
}

export default Title