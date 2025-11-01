"use client"
import React, { useEffect, useState } from 'react'
import Container from '../../common/Container'
const images=[
   "/images/serviceTwo.png",
   "/images/serviceThree.png",
   "/images/serviceFour.png"
  ]

const SpaHero = () => {
  const[currentImage, setCurrentImage]=useState(0);
   useEffect(()=>{
      const interval =setInterval(()=>{
        setCurrentImage((prev)=>(prev + 1) % images.length)
      },3000);
      return ()=> clearInterval(interval);
   },[]);

  return (
    <>
    <div className="h-[650] py-65 sm:py-82 md:py-82 lg:py-95 bg-[url('/images/serviceTwo.png')] bg-cover bg-center bg-no-repeat transition-all duration-70"
    style={{backgroundImage: `url(${images[currentImage]})`}} > </div>
    </>
  )
}

export default SpaHero

// 