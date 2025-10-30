import React from "react";
import SmollTitle from "../../common/SmollTitle";
import Title from "../../common/Title";
import Container from "../../common/Container";
const CareersHero = ()=>{
    return (
        <>
            <div className="py-50 h-[535px] bg-[url('/images/careersHero.png')] bg-cover bg-center bg-no-repeat">
            <Container>
                <div className="flex flex-col
            items-center text-center 
            md:items-start md:text-left 
            md:pl-12 lg:pl-24 xl:pl-15">
                <SmollTitle className={'text-white text-lg py-5'} smollText={'Careers'}/>
                <Title className="text-white text-5xl" titleText="Job opening"/> 
                </div>
            </Container>    
            </div>
        </>
    )
}
export default CareersHero