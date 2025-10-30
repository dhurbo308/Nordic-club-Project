import React from "react";
import Container from "../../common/Container";
import SmollTitle from '../../common/SmollTitle'
import Title from "../../common/Title";
const FacilitiesHero=()=>{
    return (
        <>
        <div className="py-50 bg-[url('/images/FacilitiesHero.png')] bg-cover bg-center bg-no-repeat"> 
            <Container>
        <div className="
            flex flex-col
            items-center text-center 
            md:items-start md:text-left
            md:pl-12 lg:pl-24 xl:pl-15">
         <SmollTitle className={'text-white py-5'} smollText={'Other service'}/>
         <Title className="text-white" titleText="Hotel facilities"/> 
        </div>

            </Container>
        </div>
        </>
    )
}
export default FacilitiesHero