import React from 'react'
import NewsHero from '../../components/sections/newsPage/NewsHero'
import Pattner from '../../components/sections/Pattner'
import ContactFrom from '../../components/sections/ContactFrom'
import NewsDetailsPage from '@/app/components/sections/newsPage/NewsDetailsPage'

const page = () => {
  return (
    <>
    <NewsHero/>
    <NewsDetailsPage/>
    <ContactFrom showBookingForm={true}/>
   <Pattner/>
    </>
  )
}

export default page