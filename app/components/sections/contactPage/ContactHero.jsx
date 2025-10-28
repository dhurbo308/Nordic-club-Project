import React from 'react'
import SmollTitle from '../../common/SmollTitle'
import Container from '../../common/Container'
import Title from "../../common/Title";

const ContactHero = () => {
  return (
    <>
    <div className="py-50 bg-[url('/images/ContactHero.png')] bg-cover bg-center bg-no-repeat " >
    <Container>
        <div>
         <SmollTitle className={'text-white py-5'} smollText={'Get in touch'}/>
         <Title className="text-white" titleText="Contact us"/> 
        </div>
    </Container>     
    </div>
    </>
    
  )
}

export default ContactHero 