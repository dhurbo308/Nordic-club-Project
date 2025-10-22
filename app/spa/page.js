import React from 'react'
import SapWellness from '../components/sections/spaPage/SapWellness'
import Service from '../components/sections/Service'
import SpaEtiquette from '../components/sections/spaPage/SpaEtiquette'
import Client from '../components/sections/Client'
import SpaHero from '../components/sections/spaPage/SpaHero'

const page = () => {
  return (
    <>
    <SpaHero/>
    <SapWellness/>
    <Service/>
    <SpaEtiquette/>
    <Client/>
    </>
  )
}

export default page