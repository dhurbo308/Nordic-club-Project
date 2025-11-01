// "use client";
// import React, { useState, useEffect, useRef } from "react";
// import Container from "../common/Container";
// import Heading from "../common/Heading";
// import Button from "../common/Button";
// import Flex from "../common/Flex";
// import Image from "next/image";
// import calender from "@/public/images/calender.png";
// import { BsChevronDown } from "react-icons/bs";
// import Star from "../common/Star";
// import SmollTitle from "../common/SmollTitle";
// import Link from "next/link";
// import DatePicker from "react-datepicker";
// import "react-datepicker/dist/react-datepicker.css";
// import ExtraBookingForm from "../forms/ExtraBookingForm";

// const HomeHero = () => {
//   const [checkIn, setCheckIn] = useState(null);
//   const [checkOut, setCheckOut] = useState(null);
//   const [adults, setAdults] = useState(1);
//   const [children, setChildren] = useState(0);
//   const [showAdultMenu, setShowAdultMenu] = useState(false);
//   const [showChildrenMenu, setShowChildrenMenu] = useState(false);

//   const adultMenuRef = useRef(null);
//   const childrenMenuRef = useRef(null);

//   // Close dropdowns when clicking outside
//   useEffect(() => {
//     const handleClickOutside = (e) => {
//       if (
//         adultMenuRef.current &&
//         !adultMenuRef.current.contains(e.target)
//       ) {
//         setShowAdultMenu(false);
//       }
//       if (
//         childrenMenuRef.current &&
//         !childrenMenuRef.current.contains(e.target)
//       ) {
//         setShowChildrenMenu(false);
//       }
//     };
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   const handleSubmit = () => {
//     console.log({
//       checkIn,
//       checkOut,
//       adults,
//       children,
//     });
//   };

//   return (
//     <div className="w-full lg:pt-30 pb-12 lg:pb-15 bg-[url('/images/HomeHero.png')] bg-cover bg-center bg-no-repeat overflow-x-hidden">
//       <Container>
//         {/* Hero Content */}
//         <div className="m-auto text-center py-55 lg:py-30">
//           <Star className={"justify-center"} />
//           <SmollTitle
//             className={"text-white py-5"}
//             smollText={"Luxury hotelbest resort"}
//           />
//           <Heading
//             className={
//               "text-2xl lg:text-[55px] text-white font-gilda tracking-widest lg:tracking-letter uppercase"
//             }
//             text={"THE PERFECT BASE FOR YOU"}
//             as={"h1"}
//           />
//         </div>

//         <Link href={"/roomes"}>
//           <Button
//             className={
//               "lg:px-8 lg:py-2 border border-white hover:bg-primary m-auto block text-white"
//             }
//             btnText={"ROOMS & SUITES"}
//           />
//         </Link>

        

//         {/* Booking Section */}
//         <div className="hidden xl:block ">
//           <ExtraBookingForm />
//         </div>
        
//       </Container>
//     </div>
    
//   );
// };

// export default HomeHero;


//2 Add animations and slide show in every 3 second
// "use client";
// import React, { useState, useEffect } from "react";
// import Container from "../common/Container";
// import Heading from "../common/Heading";
// import Button from "../common/Button";
// import Star from "../common/Star";
// import SmollTitle from "../common/SmollTitle";
// import Link from "next/link";
// import { motion, AnimatePresence } from "framer-motion";
// import ExtraBookingForm from "../forms/ExtraBookingForm";

// const backgrounds = [
//   "/images/HomeHero.png",
//   "/images/FacilitiesHero.png",
//   "/images/RoomAndSuiteHero.png",
// ];

// const HomeHero = () => {
//   const [currentIndex, setCurrentIndex] = useState(0);

//   // Auto change background every 3 seconds
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentIndex((prev) => (prev + 1) % backgrounds.length);
//     }, 3000);
//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <div className="w-full lg:pt-15 pb-12 lg:pb-12 relative overflow-hidden">
//       {/* Background Image Slider */}
//       <AnimatePresence mode="wait">
//         <motion.div
//           key={currentIndex}
//           className="absolute inset-0 bg-cover bg-center bg-no-repeat"
//           style={{
//             backgroundImage: `url(${backgrounds[currentIndex]})`,
//           }}
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           exit={{ opacity: 0 }}
//           transition={{ duration: 1 }}
//         />
//       </AnimatePresence>

//       {/* Overlay for darker tone */}
//       <div className="absolute inset-0 bg-black/40" />

//       <Container>
//         {/* Animated Content */}
//         <div className="relative z-10 flex flex-col items-center justify-center h-[80vh]">
//           <motion.div
//             key={currentIndex} // Re-animates each time background changes
//             initial={{ opacity: 0, y: 100 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0, y: -50 }}
//             transition={{ duration: 1, ease: "easeOut" }}
//             className="text-center"
//           >
//             <Star className="justify-center" />
//             <SmollTitle
//               className="text-white py-5"
//               smollText="Luxury hotelbest resort"
//             />
//             <Heading
//               className="text-2xl lg:text-[55px] text-white font-gilda tracking-widest lg:tracking-letter uppercase"
//               text="THE PERFECT BASE FOR YOU"
//               as="h1"
//             />
//             <Link href="/roomes">
//               <Button
//                 className="lg:px-8 lg:py-2 border border-white hover:bg-primary m-auto block text-white mt-6"
//                 btnText="ROOMS & SUITES"
//               />
//             </Link>
//           </motion.div>
//         </div>

//         {/* Booking Form Section */}
//         <div className="hidden xl:block relative z-10">
//           <ExtraBookingForm />
//         </div>
//       </Container>
//     </div>
//   );
// };

// export default HomeHero;
//3 ALSO CHANGE THE SUBTILe and title
"use client";
import React, { useState, useEffect } from "react";
import Container from "../common/Container";
import Heading from "../common/Heading";
import Button from "../common/Button";
import Star from "../common/Star";
import SmollTitle from "../common/SmollTitle";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import ExtraBookingForm from "../forms/ExtraBookingForm";

const slides = [
  {
    image: "/images/HomeHero.png",
    subtitle: "Luxury hotelbest resort",
    title: "THE PERFECT BASE FOR YOU",
    buttonText: "ROOMS & SUITES",
    buttonLink: "/roomes",
  },
  {
    image: "/images/FacilitiesHero.png",
    subtitle: "Where comfort meets class",
    title: "ENJOY THE BEST MOMENT OF YOUR LIFE",
    buttonText: "ROOMS & SUITES",
    buttonLink: "/roomes",
  },
  {
    image: "/images/RoomAndSuiteHero.png",
    subtitle: "Unique place to relax & enjoy",
    title: "ENJOY A LUXURY EXPERIENCE",
    buttonText: "BOOK NOW",
    buttonLink: "/roomes/room1",
  },
];

const HomeHero = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-change slide every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const currentSlide = slides[currentIndex];

  return (
    <div className="relative w-full lg:pt-15 pb-12 lg:pb-15 overflow-x-hidden">
      {/* Background Slider */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide.image}
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${currentSlide.image})` }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2 }}
        />
      </AnimatePresence>

      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Content */}
      <Container>
        <div className="relative z-10 flex flex-col items-center justify-center h-[80vh] text-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide.title}
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -80 }}
              transition={{ duration: 1, ease: "easeOut" }}
            >
              <Star className="justify-center" />
              <SmollTitle
                className="text-white py-5"
                smollText={currentSlide.subtitle}
              />
              <Heading
                className="text-2xl lg:text-[55px] text-white font-gilda tracking-widest lg:tracking-letter uppercase"
                text={currentSlide.title}
                as="h1"
              />
              <Link href={currentSlide.buttonLink}>
                <Button
                  className="lg:px-8 lg:py-2 border border-white hover:bg-primary m-auto block text-white mt-6"
                  btnText={currentSlide.buttonText}
                />
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Booking Form (desktop only) */}
        <div className="hidden xl:block relative z-10">
          <ExtraBookingForm />
        </div>
      </Container>
    </div>
  );
};

export default HomeHero;

