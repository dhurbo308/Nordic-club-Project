import React from 'react'
import RoomAndSuiteHero from '../components/sections/roomPage/RoomAndSuiteHero'
import Pattner from '../components/sections/Pattner'
import ContactFrom from '../components/sections/ContactFrom'
import ExtraService from '../components/sections/ExtraService'
import RoomDetailsHero from '../components/sections/roomPage/RoomDetailsHero'
import RoomDetails from '../components/sections/roomPage/RoomDetails'

const page = () => {
  return (
    <>
    <RoomDetailsHero/>
    <RoomDetails/>
    <ExtraService bgColor="#fbfbfbff"/>
    <ContactFrom showBookingForm={true}/>
    <Pattner/>
    </>
  )
}

export default page