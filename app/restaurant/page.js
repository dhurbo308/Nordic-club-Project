import React from 'react'
import RestaurantHero from '../components/sections/restaurantPage/RestaurantHero'
import RestaurantAbout from '../components/sections/restaurantPage/RestaurantAbout'
import RestaurantMenu from '../components/sections/restaurantPage/RestaurantMenu'
import Client from '../components/sections/Client'


const page = () => {
  return (
     <>
      <RestaurantHero/>  
      <RestaurantAbout/>
      <RestaurantMenu/>
      <Client showBookingForm={true}/>
    </>

    
  )
}

export default page