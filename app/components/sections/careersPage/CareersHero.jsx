import React from "react";
import SmollTitle from "../../common/SmollTitle";
import Title from "../../common/Title";
import Container from "../../common/Container";
const CareersHero = ()=>{
    return (
        <>
            <div className="py-50 h-[535px] bg-[url('/images/careersHero.png')] bg-cover bg-center bg-no-repeat">
            <Container>
                <div>
                <SmollTitle className={'text-white py-5'} smollText={'Careers'}/>
                <Title className="text-white" titleText="Job opening"/> 
                </div>
            </Container>    
            </div>
        </>
    )
}
export default CareersHero