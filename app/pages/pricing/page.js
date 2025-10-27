
import PricingHero from "@/app/components/sections/pricingPage/PricingHero";
import ServiceReviewAndForm from "@/app/components/sections/ourservicePage/ServiceReviewAndForm";
import React from "react";
import PricingDetails1 from "@/app/components/sections/pricingPage/PricingDetails1";
const page=()=>{
    return (
        <>
        <PricingHero/>
        <PricingDetails1/>
        
        <ServiceReviewAndForm showBookingForm={true}/>
        </>
    )
}
export default page