import AboutHero from "../components/sections/aboutPage/AboutHero";
import React from "react";
import Luxury from "../components/sections/Luxury";
import ExtraService from "../components/sections/ExtraService";
import HotelFacilities from "../components/sections/aboutPage/HotelFacilities";
import Client from "../components/sections/Client";
import MeetTheTeam from "../components/sections/aboutPage/MeetTheTeam";
const page=()=>{
    return (
        <>
        <AboutHero/>
        <Luxury/>
        <ExtraService  bgColor="#000000ff" />
        <HotelFacilities/>
        <MeetTheTeam/>
        <Client/>

        </>
    )
}
export default page