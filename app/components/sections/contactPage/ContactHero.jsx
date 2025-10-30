import React from 'react'
import SmollTitle from '../../common/SmollTitle'
import Container from '../../common/Container'
import Title from "../../common/Title";

const ContactHero = () => {
  return (
    <>
    <div className="py-50 bg-[url('/images/ContactHero.png')] bg-cover bg-center bg-no-repeat " >
    <Container>
        <div className='flex flex-col
            items-center text-center 
            md:items-start md:text-left 
            md:pl-12 lg:pl-24 xl:pl-15'>
         <SmollTitle className={'text-white text-lg py-5'} smollText={'Get in touch'}/>
         <Title className="text-white text-5xl" titleText="Contact us"/> 
        </div>
    </Container>     
    </div>
    </>
    
  )
}

export default ContactHero 