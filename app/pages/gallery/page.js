import GalleryHero from "@/app/components/sections/galleryPage/GalleryHero";
import GalleryIamge from "@/app/components/sections/galleryPage/GalleryImage";
import GalleryVideo from "@/app/components/sections/galleryPage/GalleryVideo";
import ServiceReviewAndForm from "@/app/components/sections/ourservicePage/ServiceReviewAndForm";
import React from "react";
 const page=()=>{
    return (
        <>
        <GalleryHero/>
        <GalleryIamge/>
        <GalleryVideo/>
        <ServiceReviewAndForm showBookingForm={true}/>
        </>
    )
 }
 export default page