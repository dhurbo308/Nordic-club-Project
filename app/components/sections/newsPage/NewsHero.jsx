import React from 'react'
import SmollTitle from '../../common/SmollTitle'
import Container from '../../common/Container'
import Title from "../../common/Title";

const NewsHero = () => {
  return (
    <>
    <div className="py-50 bg-[url('/images/RoomAndSuiteHero.png')] bg-cover bg-center bg-no-repeat " >
    <Container>
        <div>
         <SmollTitle className={'text-white py-5'} smollText={'Hotel blog'}/>
         <Title className="text-white" titleText="Our News"/> 
        </div>
    </Container>    
    </div>
    </>
    
  )
}

export default NewsHero 
