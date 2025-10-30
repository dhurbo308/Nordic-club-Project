import React from 'react'
import SmollTitle from '../../common/SmollTitle'
import Container from '../../common/Container'
import Title from "../../common/Title";

const GalleryHero = () => {
  return (
    <>
    <div className="py-50 h-[535px] bg-[url('/images/OurServiceHero.png')] bg-cover bg-center bg-no-repeat">
    <Container>
        <div className="
            flex flex-col
            items-center text-center 
            md:items-start md:text-left 
            md:pl-12 lg:pl-24 xl:pl-40">
         <SmollTitle className={'text-white py-5 text-lg'} smollText={'Images & Videos'}/>
         <Title className="text-white text-5xl" titleText="Our Gallery"/> 
        </div>
    </Container>    
    </div>
    </>
    
  )
}

export default GalleryHero 