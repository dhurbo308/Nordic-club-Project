import React from "react";
import Container from "../../common/Container";
import SmollTitle from '../../common/SmollTitle'
import Title from "../../common/Title";
const AskedQuestionHero=()=>{
    return (
        <>
        <div className="py-50 bg-[url('/images/FacilitiesHero.png')] bg-cover bg-center bg-no-repeat"> 
            <Container>
        <div>
         <SmollTitle className={'text-white py-5'} smollText={'F.A.QS'}/>
         <Title className="text-white" titleText="Frequently asked question"/> 
        </div>

            </Container>
        </div>
        </>
    )
}
export default AskedQuestionHero