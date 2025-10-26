import React from 'react'
import Star from '../../common/Star'
import SmollTitle from '../../common/SmollTitle'
import Container from '../../common/Container'
import Title from "../../common/Title";

const RoomAndSuiteHero = () => {
  return (
    <>
    <div className="py-50 bg-[url('/images/RoomAndSuiteHero.png')] bg-cover bg-center bg-no-repeat " >
    <Container>
        <div>
         <Star className={'flex items-center justify-center pr-270'}/>
         <SmollTitle className={'text-white py-5'} smollText={'The Cappa Luxuary Hotel'}/>
         <Title className="text-white" titleText="Room & Suites"/> 
        </div>
    </Container>
       
         
    </div>
    </>
    
  )
}

export default RoomAndSuiteHero 
