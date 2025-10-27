import React from 'react'
import Heading from '../../components/common/Heading'
import FacilitiesHero from '@/app/components/sections/facilitiesPage/FacilitiesHero'
import FacilitiesDetails from '@/app/components/sections/facilitiesPage/FacilitiesDetails'
import ContactFrom from '@/app/components/sections/ContactFrom'
import Pattner from '@/app/components/sections/Pattner'


const page = () => {
  return (
    <>
    <FacilitiesHero />
    <FacilitiesDetails />
    <ContactFrom showBookingForm={true}/>
    <Pattner/>
    </>
  )
}

export default page