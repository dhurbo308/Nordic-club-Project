import ContactFrom from '@/app/components/sections/ContactFrom'
import OurServiceHero from '@/app/components/sections/ourservicePage/OurServiceHero'
import ServiceReviewAndForm from '@/app/components/sections/ourservicePage/ServiceReviewAndForm'
import Service from '@/app/components/sections/Service'
import SpaEtiquette from '@/app/components/sections/spaPage/SpaEtiquette'
import React from 'react'

const page = () => {
  return (
    <>
    <OurServiceHero/>
    <Service/>
    <SpaEtiquette/>
    {/* <ContactFrom showBookingForm={true}/> */}
    <ServiceReviewAndForm showBookingForm={true}/>
    </>
  )
}

export default page