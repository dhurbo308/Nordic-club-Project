import AskedQuestionHero from "@/app/components/sections/askedquestionPage/AskedQuestionHero";
import FrequentlyAskedQuestions from "@/app/components/sections/askedquestionPage/FrequentlyAskedQuestions";
import ServiceReviewAndForm from "@/app/components/sections/ourservicePage/ServiceReviewAndForm";
import React from "react";
const page = ()=>{
    return (
        <>
        <AskedQuestionHero/>
        <FrequentlyAskedQuestions/>
        <ServiceReviewAndForm showBookingForm={true}/>
        </>
    )
}
export default page