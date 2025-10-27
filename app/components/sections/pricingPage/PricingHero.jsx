import React from "react";
import SmollTitle from "../../common/SmollTitle";
import Title from "../../common/Title";
import Container from "../../common/Container";
const PricingHero = ()=>{
    return (
        <>
            <div className="py-50 h-[535px] bg-[url('/images/OurServiceHero.png')] bg-cover bg-center bg-no-repeat">
            <Container>
                <div>
                <SmollTitle className={'text-white py-5'} smollText={'Pricing plan'}/>
                <Title className="text-white" titleText="Extra Pricing"/> 
                </div>
            </Container>    
            </div>
        </>
    )
}
export default PricingHero