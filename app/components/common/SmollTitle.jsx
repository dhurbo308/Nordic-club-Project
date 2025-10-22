import React from 'react'
import Heading from './Heading'

const SmollTitle = ({className, smollText}) => {
  return (
    <>
    <Heading className={`lg:text-[15px] text-sm  font-condensed tracking-widest lg:tracking-letter uppercase ${className}`} text={smollText} as={'h5'}/>
    </>
  )
}

export default SmollTitle