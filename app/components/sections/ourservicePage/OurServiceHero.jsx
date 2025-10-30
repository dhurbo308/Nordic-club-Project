import React from 'react'
import SmollTitle from '../../common/SmollTitle'
import Container from '../../common/Container'
import Title from "../../common/Title";

const OurServiceHero = () => {
  return (
    <>
    <div className="py-50 h-[535px] bg-[url('/images/OurServiceHero.png')] bg-cover bg-center bg-no-repeat">
    <Container>
        <div className="
            flex flex-col
            items-center text-center 
            md:items-start md:text-left
            md:pl-12 lg:pl-24 xl:pl-15
          ">
         <SmollTitle className={'text-white text-sm md:text-base tracking-wider mb-2'} smollText={'Discover'}/>
         <Title className="text-white text-3xl md:text-5xl lg:text-[46px] leading-snug" titleText="Our Services"/> 
        </div>
    </Container>    
    </div>
    </>
    
  )
}

export default OurServiceHero