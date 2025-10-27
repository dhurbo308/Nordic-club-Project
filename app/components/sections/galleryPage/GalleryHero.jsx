import React from 'react'
import SmollTitle from '../../common/SmollTitle'
import Container from '../../common/Container'
import Title from "../../common/Title";

const GalleryHero = () => {
  return (
    <>
    <div className="py-50 h-[535px] bg-[url('/images/OurServiceHero.png')] bg-cover bg-center bg-no-repeat">
    <Container>
        <div>
         <SmollTitle className={'text-white py-5'} smollText={'Image & Video'}/>
         <Title className="text-white" titleText="Our Gallery"/> 
        </div>
    </Container>    
    </div>
    </>
    
  )
}

export default GalleryHero 