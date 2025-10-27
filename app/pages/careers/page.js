import CareersHero from "@/app/components/sections/careersPage/CareersHero";
import JobCategory from "@/app/components/sections/careersPage/JobCategory";
import ServiceReviewAndForm from "@/app/components/sections/ourservicePage/ServiceReviewAndForm";
import React from "react";
const page = () =>{
    return (
        <>
        <CareersHero/>
        <JobCategory/>
        <ServiceReviewAndForm showBookingForm={true}/>
        </>
    )
}
export default page