import React from "react";
import ContactHero from "../components/sections/contactPage/ContactHero";
import Pattner from "../components/sections/Pattner";
import ContactFrom from "../components/sections/ContactFrom";
import ContactContent from "../components/sections/contactPage/ContactContent";
const page = ()=>{
    return (
        <>
        <ContactHero/>
        <ContactContent/>
        <ContactFrom showBookingForm={true}/>
        <Pattner/>
        </>
    )
}
export default page