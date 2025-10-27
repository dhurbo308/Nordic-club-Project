import React from "react";
import Container from "../../common/Container";
import SmollTitle from '../../common/SmollTitle'
import Title from "../../common/Title";
const FacilitiesHero=()=>{
    return (
        <>
        <div className="py-50 bg-[url('/images/FacilitiesHero.png')] bg-cover bg-center bg-no-repeat"> 
            <Container>
        <div>
         <SmollTitle className={'text-white py-5'} smollText={'Other service'}/>
         <Title className="text-white" titleText="Hotel facilities"/> 
        </div>

            </Container>
        </div>
        </>
    )
}
export default FacilitiesHero