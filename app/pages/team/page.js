import TeamHero from "@/app/components/sections/teamPage/TeamHero";
import ServiceReviewAndForm from "@/app/components/sections/ourservicePage/ServiceReviewAndForm";
import React from "react";
import TeamMember from "@/app/components/sections/teamPage/TeamMember";
const page=()=>{
    return (
        <>
        <TeamHero/>
        <TeamMember/>
        <ServiceReviewAndForm showBookingForm={true}/>
        </>
    )
}
export default page