import React from 'react'
import SmollTitle from '../../common/SmollTitle'
import Container from '../../common/Container'
import Title from "../../common/Title";

const TeamHero = () => {
  return (
    <>
    <div className="py-50 h-[535px] bg-[url('/images/OurServiceHero.png')] bg-cover bg-center bg-no-repeat">
    <Container>
        <div>
         <SmollTitle className={'text-white py-5'} smollText={'Professionals'}/>
         <Title className="text-white" titleText="Meet the team"/> 
        </div>
    </Container>    
    </div>
    </>
    
  )
}

export default TeamHero 