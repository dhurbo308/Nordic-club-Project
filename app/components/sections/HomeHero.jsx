// import React from 'react'
// import Container from '../common/Container'
// import { IoIosStar } from "react-icons/io";
// import Heading from '../common/Heading';
// import Button from '../common/Button';
// import Flex from '../common/Flex';
// import Image from 'next/image';
// import calender from '@/public/images/calender.png'
// import { BsChevronDown } from "react-icons/bs";
// import Star from '../common/Star';
// import SmollTitle from '../common/SmollTitle';
// import Link from 'next/link';

// const HomeHero = () => {
//   return (
//   <div className="w-full lg:pt-30 pb-10 bg-[url('/images/HomeHero.png')] bg-cover bg-center bg-no-repeat overflow-x-hidden">
//     <Container>
//       <div className="lg:w-[800px] m-auto text-center py-20 lg:py-30">
//         <Star className={'justify-center'}/>
//         <SmollTitle className={'text-white py-5'} smollText={'Luxury hotelbest resort'}/>
//         <Heading className={'text-2xl lg:text-[55px] text-white font-gilda tracking-widest lg:tracking-letter uppercase'} text={'THE PERFECT BASE FOR YOU'} as={'h1'}/>
//       </div>
//       <Link href={"/roomes"}>
//         <Button className={'px-8 py-2 border-1 border-white hover:bg-primary m-auto block'} btnText={'ROOMS & SUITES'}/>
//       </Link>
      
//       <div className="pt-20">
//         <Flex className={'flex-wrap gap-y-3'}>
//           <div className="bg-white w-[32%] lg:w-[20%] p-4 hover:bg-primary group">
//             <Flex>
//               <Heading className={'text-base text-black font-condensed group-hover:text-white'} text={'Check in'} as={'h5'}/>
//             <Image src={calender} alt='calender.png'/>
//             </Flex>
//           </div>
//           <div className="bg-white w-[36%] lg:w-[20%] p-4 hover:bg-primary group">
//             <Flex>
//               <Heading className={'text-base text-black font-condensed group-hover:text-white'} text={'Check out'} as={'h5'}/>
//             <Image src={calender} alt='calender.png'/>
//             </Flex>
//           </div>
//           <div className="bg-white w-[28%] lg:w-[20%] p-4 flex items-center justify-end gap-x-2 lg:gap-x-12 hover:bg-primary group">
//             <Heading className={' text-base text-black font-condensed group-hover:text-white'} text={'1Adult'} as={'h5'}/>
//             <BsChevronDown className='lg:size-5 group-hover:text-white'/>
//           </div>
//           <div className="bg-white w-[32%] lg:w-[20%] p-4 flex items-center justify-evenly hover:bg-primary group ">
//             <Heading className={'text-base text-black font-condensed group-hover:text-white'} text={'Children'} as={'h5'}/>
//             <BsChevronDown className='lg:size-5 group-hover:text-white'/>
//           </div>
//           <div className="bg-white w-[32%] lg:w-[19%] p-4 text-center hover:bg-primary group">
//             <Heading className={'text-base text-black font-condensed group-hover:text-white'} text={'Check in'} as={'h5'}/>
//           </div>
//         </Flex>
//       </div>
//     </Container>
//   </div>

//   )
// }

// export default HomeHero

//2
// import React from 'react'
// import Container from '../common/Container'
// import { IoIosStar } from "react-icons/io";
// import Heading from '../common/Heading';
// import Button from '../common/Button';
// import Flex from '../common/Flex';
// import Image from 'next/image';
// import calender from '@/public/images/calender.png'
// import { BsChevronDown } from "react-icons/bs";
// import Star from '../common/Star';
// import SmollTitle from '../common/SmollTitle';
// import Link from 'next/link';

// const HomeHero = () => {
//   return (
//     <div className="w-full lg:pt-30 pb-10 bg-[url('/images/HomeHero.png')] bg-cover bg-center bg-no-repeat overflow-x-hidden">
//       <Container>
//         {/* Header */}
//         <div className="lg:w-[800px] m-auto text-center py-20 lg:py-30">
//           <Star className={'justify-center'} />
//           <SmollTitle className={'text-white py-5'} smollText={'Luxury hotelbest resort'} />
//           <Heading
//             className={'text-2xl lg:text-[55px] text-white font-gilda tracking-widest lg:tracking-letter uppercase'}
//             text={'THE PERFECT BASE FOR YOU'}
//             as={'h1'}
//           />
//         </div>

//         {/* Main CTA */}
//         <Link href={"/roomes"}>
//           <Button className={'px-8 py-2 border border-white hover:bg-primary m-auto block'} btnText={'ROOMS & SUITES'} />
//         </Link>

//         {/* Availability Section */}
//         <div className="pt-20">
//           <Flex className={'flex-wrap gap-y-3 justify-between'}>
//             {/* Check in */}
//             <button className="bg-white w-[48%] lg:w-[19%] p-4 hover:bg-primary group transition-all duration-300 ">
//               <Flex className="items-center justify-between">
//                 <Heading className={'text-base text-black font-condensed group-hover:text-white'} text={'Check in'} as={'h5'} />
//                 <Image src={calender} alt='calender.png' />
//               </Flex>
//             </button>

//             {/* Check out */}
//             <button className="bg-white w-[48%] lg:w-[19%] p-4 hover:bg-primary group transition-all duration-300 rounded-md">
//               <Flex className="items-center justify-between">
//                 <Heading className={'text-base text-black font-condensed group-hover:text-white'} text={'Check out'} as={'h5'} />
//                 <Image src={calender} alt='calender.png' />
//               </Flex>
//             </button>

//             {/* Adults */}
//             <button className="bg-white w-[48%] lg:w-[19%] p-4 flex items-center justify-between hover:bg-primary group transition-all duration-300 rounded-md">
//               <Heading className={'text-base text-black font-condensed group-hover:text-white'} text={'1 Adult'} as={'h5'} />
//               <BsChevronDown className='lg:size-5 group-hover:text-white' />
//             </button>

//             {/* Children */}
//             <button className="bg-white w-[48%] lg:w-[19%] p-4 flex items-center justify-between hover:bg-primary group transition-all duration-300 rounded-md">
//               <Heading className={'text-base text-black font-condensed group-hover:text-white'} text={'Children'} as={'h5'} />
//               <BsChevronDown className='lg:size-5 group-hover:text-white' />
//             </button>

//             {/* Search Button */}
//             <Link href="/search-room" className="bg-primary w-[100%] lg:w-[19%] p-4 text-center hover:bg-black transition-all duration-300 rounded-md">
//               <Heading className={'text-base text-white font-condensed'} text={'Search Room'} as={'h5'} />
//             </Link>
//           </Flex>
//         </div>
//       </Container>
//     </div>
//   )
// }

// export default HomeHero

"use client";
import React, { useState } from "react";
import Container from "../common/Container";
import { IoIosStar } from "react-icons/io";
import Heading from "../common/Heading";
import Button from "../common/Button";
import Flex from "../common/Flex";
import Image from "next/image";
import calender from "@/public/images/calender.png";
import { BsChevronDown } from "react-icons/bs";
import Star from "../common/Star";
import SmollTitle from "../common/SmollTitle";
import Link from "next/link";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

const HomeHero = () => {
  const [checkIn, setCheckIn] = useState(null);
  const [checkOut, setCheckOut] = useState(null);
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [showAdultMenu, setShowAdultMenu] = useState(false);
  const [showChildrenMenu, setShowChildrenMenu] = useState(false);

  return (
    <div className="w-full lg:pt-30 pb-10 bg-[url('/images/HomeHero.png')] bg-cover bg-center bg-no-repeat overflow-x-hidden">
      <Container>
        <div className="lg:w-[800px] m-auto text-center py-20 lg:py-30">
          <Star className={"justify-center"} />
          <SmollTitle
            className={"text-white py-5"}
            smollText={"Luxury hotelbest resort"}
          />
          <Heading
            className={
              "text-2xl lg:text-[55px] text-white font-gilda tracking-widest lg:tracking-letter uppercase"
            }
            text={"THE PERFECT BASE FOR YOU"}
            as={"h1"}
          />
        </div>

        <Link href={"/roomes"}>
          <Button
            className={
              "px-8 py-2 border-1 border-white hover:bg-primary m-auto block"
            }
            btnText={"ROOMS & SUITES"}
          />
        </Link>

        {/* Booking Section */}
        <div className="pt-20">
          <Flex className={"flex-wrap gap-y-3 relative"}>
            {/* Check In */}
            <div className="relative bg-white w-[32%] lg:w-[20%] p-4 hover:bg-primary group cursor-pointer">
              <Flex
                className={"justify-between items-center"}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="text-left h-5">
                  <Heading
                    className={
                      "text-base text-black font-condensed group-hover:text-white"
                    }
                    text={"Check in"}
                    as={"h5"}
                  />
                  <DatePicker
                    selected={checkIn}
                    onChange={(date) => setCheckIn(date)}
                    // placeholderText="Select Date"
                    className="text-sm text-gray-700 outline-none border-none w-full bg-transparent"
                    calendarClassName="rounded-lg shadow-lg"
                  />
                </div>
                <Image src={calender} alt="calender.png" />
              </Flex>
            </div>

            {/* Check Out */}
            <div className="relative bg-white w-[36%] lg:w-[20%] p-4 hover:bg-primary group cursor-pointer">
              <Flex
                className={"justify-between items-center"}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="text-left h-5">
                  <Heading
                    className={
                      "text-base text-black font-condensed group-hover:text-white"
                    }
                    text={"Check out"}
                    as={"h5"}
                  />
                  <DatePicker
                    selected={checkOut}
                    onChange={(date) => setCheckOut(date)}
                    // placeholderText="Select Date"
                    className="text-sm text-gray-700 outline-none border-none w-full bg-transparent"
                  />
                </div>
                <Image src={calender} alt="calender.png" />
              </Flex>
            </div>

            {/* Adults */}
            <div
              className="relative bg-white w-[28%] lg:w-[20%] p-4 flex items-center justify-between hover:bg-primary group cursor-pointer"
              onClick={() => setShowAdultMenu(!showAdultMenu)}
            >
              <Heading
                className={
                  "text-base text-black font-condensed group-hover:text-white"
                }
                text={`${adults} Adult${adults > 1 ? "s" : ""}`}
                as={"h5"}
              />
              <BsChevronDown className="lg:size-5 group-hover:text-white" />
              {showAdultMenu && (
                <div className="absolute top-full left-0 bg-white shadow-lg rounded-lg mt-2 w-full z-20">
                  {[1, 2, 3, 4, 5].map((num) => (
                    <div
                      key={num}
                      onClick={() => {
                        setAdults(num);
                        setShowAdultMenu(false);
                      }}
                      className="p-2 hover:bg-gray-100 cursor-pointer"
                    >
                      {num} Adult{num > 1 ? "s" : ""}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Children */}
            <div
              className="relative bg-white w-[32%] lg:w-[20%] p-4 flex items-center justify-between hover:bg-primary group cursor-pointer"
              onClick={() => setShowChildrenMenu(!showChildrenMenu)}
            >
              <Heading
                className={
                  "text-base text-black font-condensed group-hover:text-white"
                }
                text={`${children} Children`}
                as={"h5"}
              />
              <BsChevronDown className="lg:size-5 group-hover:text-white " />
              {showChildrenMenu && (
                <div className="absolute top-full left-0 bg-white shadow-lg rounded-lg mt-2 w-full z-20">
                  {[0, 1, 2, 3, 4].map((num) => (
                    <div
                      key={num}
                      onClick={() => {
                        setChildren(num);
                        setShowChildrenMenu(false);
                      }}
                      className="p-2 hover:bg-gray-100 cursor-pointer"
                    >
                      {num} Children
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Submit Button */}
            <div className="bg-white w-[32%] lg:w-[19%] p-4 text-center hover:bg-primary group cursor-pointer">
              <Heading
                className={
                  "text-base text-black font-condensed group-hover:text-white"
                }
                text={"Check in"}
                as={"h5"}
              />
            </div>
          </Flex>
        </div>
      </Container>
    </div>
  );
};

export default HomeHero;
