import React from "react";
import Container from "../../common/Container";
import SmollTitle from '../../common/SmollTitle'
import Title from "../../common/Title";
const AskedQuestionHero=()=>{
    return (
        <>
        <div className="py-50 bg-[url('/images/FacilitiesHero.png')] bg-cover bg-center bg-no-repeat"> 
            <Container>
        <div className="flex flex-col
            items-center text-center 
            md:items-start md:text-left 
            md:pl-12 lg:pl-24 xl:pl-15">
         <SmollTitle className={'text-white text-lg py-5'} smollText={'F.A.QS'}/>
         <Title className="text-white text-5xl" titleText="Frequently asked question"/> 
        </div>

            </Container>
        </div>
        </>
    )
}
export default AskedQuestionHero