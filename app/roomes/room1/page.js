import React from 'react'
import RoomAndSuiteHero from '../../components/sections/roomPage/RoomAndSuiteHero'
import Pattner from '../../components/sections/Pattner'
import ContactFrom from '../../components/sections/ContactFrom'
import ExtraService from '../../components/sections/ExtraService'
import SearchRoom from '../../components/sections/roomPage/SearchRoom'
import BookingRoom from '@/app/components/sections/roomPage/BookingRoom'


const page = () => {
  return (
    <>
    <RoomAndSuiteHero/> 
    <BookingRoom/>
    <SearchRoom/>
    <ExtraService bgColor="#000000"/>
    <ContactFrom showBookingForm={true}/>
    <Pattner/>
    </>
  )
}

export default page