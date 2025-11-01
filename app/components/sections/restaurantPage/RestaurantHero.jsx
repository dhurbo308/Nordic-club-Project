// import React from 'react'
// import Container from '../../common/Container'
// import Peragrap from '../../common/Peragrap'

// const RestaurantHero = () => {
//   return (
//     <>
//     <div className=" py-32 lg:py-64 h-[650] sm:h-auto md:h-[650] lg:h-[818] px-3  bg-[url('/images/restaurantBg.png')] bg-cover bg-center bg-no-repeat">
//         <Container>
            
//         </Container>
//     </div>
//     </>
//   )
// }

// export default RestaurantHero

"use client";
import React, { useState, useEffect } from "react";
import Container from "../../common/Container";

const images = [
  "/images/restaurantBg.png",
  "/images/restaurantBg2.png",
  
];

const RestaurantHero = () => {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 3000); // change every 3 seconds

    return () => clearInterval(interval); // cleanup on unmount
  }, []);

  return (
    <div
      className="py-32 lg:py-64 sm:h-auto md:h-[650px] lg:h-[818px] px-3 bg-cover bg-center bg-no-repeat transition-all duration-700"
      style={{ backgroundImage: `url(${images[currentImage]})` }}
    >
      <Container>
       
      </Container>
    </div>
  );
};

export default RestaurantHero;
