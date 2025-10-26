import React from 'react'
import RoomAndSuiteHero from '../../components/sections/roomPage/RoomAndSuiteHero'
import Pattner from '../../components/sections/Pattner'
import ContactFrom from '../../components/sections/ContactFrom'
import ExtraService from '../../components/sections/ExtraService'
import SearchRoom from '../../components/sections/roomPage/SearchRoom'
import RoomPromotional from '../../components/sections/roomPage/RoomPromotional'


const page = () => {
  return (
    <>
    <RoomAndSuiteHero/>
    <RoomPromotional/>
    <SearchRoom/>
    <ExtraService bgColor="#000000"/>
    <ContactFrom/>
    <Pattner/>
    </>
  )
}

export default page