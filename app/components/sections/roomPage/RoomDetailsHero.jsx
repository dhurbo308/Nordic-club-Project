"use client";
import React, { useState, useEffect } from "react";
import Container from "../../common/Container";

const images = [
  "/images/FacilitiesHero.png",
  "/images/CareersHero.png",
  
];

const RoomDetailsHero = () => {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 3000); // change every 3 seconds

    return () => clearInterval(interval); // cleanup on unmount
  }, []);

  return (
    <div
      className="py-32 lg:py-64 sm:h-auto md:h-[600px] lg:h-[818px] px-3 bg-cover bg-center bg-no-repeat transition-all duration-700"
      style={{ backgroundImage: `url(${images[currentImage]})` }}
    >
      <Container>
       
      </Container>
    </div>
  );
};

export default RoomDetailsHero;