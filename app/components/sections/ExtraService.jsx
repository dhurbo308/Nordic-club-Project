// import React from 'react'
// import Container from '../common/Container'
// import Flex from '../common/Flex'
// import Heading from '../common/Heading'
// import Peragrap from '../common/Peragrap'
// import { HiOutlinePhoneArrowDownLeft } from "react-icons/hi2";
// import Image from 'next/image'
// import extraOne from '@/public/images/extraOne.png'
// import extraTwo from '@/public/images/extraTwo.png'
// import SmollTitle from '../common/SmollTitle'
// import Title from '../common/Title'
// import { ExtraServiceBgColor } from '@/app/constants/colors'

// const ExtraService = () => {
//   return (
//     <>
//     <div style={{ backgroundColor: ExtraServiceBgColor }} className="py-20">
//         <Container>
//             <Flex className={'lg:flex-row flex-col gap-y-4'}>
//                 <div className="bg-black lg:w-[32%] py-7 px-4">
//                     <SmollTitle className={'text-primary'} smollText={'Best Prices'}/>
//                     <Title className={'text-white'} titleText={'Extra Services'}/>
//                     <Peragrap className={'py-4 text-white'} peraText={'The best prices for your relaxing vacation. The utanislen quam nestibulum ac quame odion elementum sceisue the aucan. '}/>
//                     <Peragrap className={'text-white py-4'} peraText={'Orci varius natoque penatibus et magnis disney parturient monte nascete ridiculus mus nellen etesque habitant morbine.'}/>
//                     <div className="flex items-center pt-6">
//                     <div className="">
//                     <HiOutlinePhoneArrowDownLeft className='size-12 text-primary'/>
//                     </div>
//                     <div className="">
//                     <Heading className={'text-[15px] text-primary font-barlow'} text={'Reservation'} as={'h6'}/>
//                     <Heading className={'text-[27px] text-primary font-barlow'} text={'855 1010 555'} as={'h4'}/>
//                     </div>
//                     </div>
//                 </div>
//                 <div className="w-full bg-accent lg:w-[32%]">
//                     <Image className='w-full' src={extraOne} alt='extraOne.png'/>
//                     <div className="px-4 py-8">
//                         <Heading className={'text-textDark text-2xl font-gilda'} text={'Room Cleaning'} as={'h4'}/>
//                         <Heading className={'text-primary text-[40px] font-gilda'} text={<><span>$50</span><span className='text-base text-secondary font-barlow'>/ daily</span></>} as={'h4'}/>
//                         <div className="flex items-center gap-x-1">
//                             <div className="w-[5px] h-[5px] rounded-full bg-secondary"></div>
//                             <Peragrap className={'text-black'} peraText={'Hotel ut nisan the duru'}/>
//                         </div>
//                         <div className="flex items-center gap-x-1">
//                             <div className="w-[5px] h-[5px] rounded-full bg-secondary"></div>
//                             <Peragrap className={'text-black'} peraText={'Orci miss natoque vasa ince'}/>
//                         </div>
//                         <div className="flex items-center gap-x-1">
//                             <div className="w-[5px] h-[5px] rounded-full bg-secondary"></div>
//                             <Peragrap className={'text-black'} peraText={'Clean sorem ipsum morbin'}/>
//                         </div>
//                     </div>
//                 </div>

//                 <div className="w-full bg-accent lg:w-[32%]">
//                     <Image className='w-full' src={extraTwo} alt='extraTwo.png'/>
//                     <div className="px-4 py-8">
//                         <Heading className={'text-textDark text-2xl font-gilda'} text={'Drinks included'} as={'h4'}/>
//                         <Heading className={'text-primary text-[40px] font-gilda'} text={<><span>$30</span><span className='text-base text-secondary font-barlow'>/ daily</span></>} as={'h4'}/>
//                         <div className="flex items-center gap-x-1">
//                             <div className="w-[5px] h-[5px] rounded-full bg-secondary"></div>
//                             <Peragrap className={'text-black'} peraText={'Hotel ut nisan the duru'}/>
//                         </div>
//                         <div className="flex items-center gap-x-1">
//                             <div className="w-[5px] h-[5px] rounded-full bg-secondary"></div>
//                             <Peragrap className={'text-black'} peraText={'Orci miss natoque vasa ince'}/>
//                         </div>
//                         <div className="flex items-center gap-x-1">
//                             <div className="w-[5px] h-[5px] rounded-full bg-secondary"></div>
//                             <Peragrap className={'text-black'} peraText={'Clean sorem ipsum morbin'}/>
//                         </div>
//                     </div>
//                 </div>
                
//             </Flex>
//             <div className="flex items-center justify-center gap-x-3 pt-15">
//                 <div className="w-3 h-3 rounded-full border-2 border-yellow-500 hover:bg-yellow-500"></div>
//                 <div className="w-3 h-3 rounded-full border-2 border-yellow-500 hover:bg-yellow-500"></div>
//                 <div className="w-3 h-3 rounded-full border-2 border-yellow-500 hover:bg-yellow-500"></div>
//             </div>
//         </Container>
//     </div>
//     </>
//   )
// }

// export default ExtraService
//2 without animation
// import React from 'react'
// import Container from '../common/Container'
// import Flex from '../common/Flex'
// import Heading from '../common/Heading'
// import Peragrap from '../common/Peragrap'
// import { HiOutlinePhoneArrowDownLeft } from "react-icons/hi2";
// import Image from 'next/image'
// import extraOne from '@/public/images/extraOne.png'
// import extraTwo from '@/public/images/extraTwo.png'
// import SmollTitle from '../common/SmollTitle'
// import Title from '../common/Title'
// import { ExtraServiceBgColor } from '@/app/constants/colors'

// const ExtraService = ({ bgColor }) => {
//   return (
//     <div style={{ backgroundColor: bgColor || ExtraServiceBgColor }} className="py-20">
//       <Container>
//         <Flex className={'lg:flex-row md:flex-row md:gap-1 flex-col gap-y-4'}>
//           <div className="bg-black lg:w-[32%] py-7 px-4">
//             <SmollTitle className={'text-primary'} smollText={'Best Prices'} />
//             <Title className={'text-white'} titleText={'Extra Services'} />
//             <Peragrap className={'py-4 text-white'} peraText={'The best prices for your relaxing vacation. The utanislen quam nestibulum ac quame odion elementum sceisue the aucan.'} />
//             <Peragrap className={'text-white py-4'} peraText={'Orci varius natoque penatibus et magnis disney parturient monte nascete ridiculus mus nellen etesque habitant morbine.'} />
//             <div className="flex items-center pt-6">
//               <HiOutlinePhoneArrowDownLeft className='size-12 text-primary' />
//               <div className="ml-3">
//                 <Heading className={'text-[15px] text-primary font-barlow'} text={'Reservation'} as={'h6'} />
//                 <Heading className={'text-[27px] text-primary font-barlow'} text={'855 1010 555'} as={'h4'} />
//               </div>
//             </div>
//           </div>

//           {/* Card 1 */}
//           <div className="w-full bg-accent lg:w-[32%]">
//             <Image className='w-full' src={extraOne} alt='extraOne.png' />
//             <div className="px-4 py-8">
//               <Heading className={'text-textDark text-2xl font-gilda'} text={'Room Cleaning'} as={'h4'} />
//               <Heading className={'text-primary text-[40px] font-gilda'} text={<><span>$50</span><span className='text-base text-secondary font-barlow'>/ daily</span></>} as={'h4'} />
//               <div className="flex items-center gap-x-1">
//                 <div className="w-[5px] h-[5px] rounded-full bg-secondary"></div>
//                 <Peragrap className={'text-black'} peraText={'Hotel ut nisan the duru'} />
//               </div>
//               <div className="flex items-center gap-x-1">
//                 <div className="w-[5px] h-[5px] rounded-full bg-secondary"></div>
//                 <Peragrap className={'text-black'} peraText={'Orci miss natoque vasa ince'} />
//               </div>
//               <div className="flex items-center gap-x-1">
//                 <div className="w-[5px] h-[5px] rounded-full bg-secondary"></div>
//                 <Peragrap className={'text-black'} peraText={'Clean sorem ipsum morbin'} />
//               </div>
//             </div>
//           </div>

//           {/* Card 2 */}
//           <div className="w-full bg-accent lg:w-[32%]">
//             <Image className='w-full' src={extraTwo} alt='extraTwo.png' />
//             <div className="px-4 py-8">
//               <Heading className={'text-textDark text-2xl font-gilda'} text={'Drinks included'} as={'h4'} />
//               <Heading className={'text-primary text-[40px] font-gilda'} text={<><span>$30</span><span className='text-base text-secondary font-barlow'>/ daily</span></>} as={'h4'} />
//               <div className="flex items-center gap-x-1">
//                 <div className="w-[5px] h-[5px] rounded-full bg-secondary"></div>
//                 <Peragrap className={'text-black'} peraText={'Hotel ut nisan the duru'} />
//               </div>
//               <div className="flex items-center gap-x-1">
//                 <div className="w-[5px] h-[5px] rounded-full bg-secondary"></div>
//                 <Peragrap className={'text-black'} peraText={'Orci miss natoque vasa ince'} />
//               </div>
//               <div className="flex items-center gap-x-1">
//                 <div className="w-[5px] h-[5px] rounded-full bg-secondary"></div>
//                 <Peragrap className={'text-black'} peraText={'Clean sorem ipsum morbin'} />
//               </div>
//             </div>
//           </div>
//         </Flex>

//         <div className="flex items-center justify-center gap-x-3 pt-15">
//           {[1, 2, 3].map((_, index) => (
//             <div
//               key={index}
//               className="w-3 h-3 rounded-full border-2 border-yellow-500 hover:bg-yellow-500"
//             ></div>
//           ))}
//         </div>
//       </Container>
//     </div>
//   )
// }

// export default ExtraService

//3 With animation
// "use client";
// import React, { useState } from "react";
// import Container from "../common/Container";
// import Flex from "../common/Flex";
// import Heading from "../common/Heading";
// import Peragrap from "../common/Peragrap";
// import { HiOutlinePhoneArrowDownLeft } from "react-icons/hi2";
// import Image from "next/image";
// import extraOne from "@/public/images/extraOne.png";
// import extraTwo from "@/public/images/extraTwo.png";
// import SmollTitle from "../common/SmollTitle";
// import Title from "../common/Title";
// import { ExtraServiceBgColor } from "@/app/constants/colors";
// import { motion, AnimatePresence } from "framer-motion";

// const cards = [
//   {
//     image: extraOne,
//     title: "Room Cleaning",
//     price: "$50",
//     details: [
//       "Hotel ut nisan the duru",
//       "Orci miss natoque vasa ince",
//       "Clean sorem ipsum morbin",
//     ],
//   },
//   {
//     image: extraTwo,
//     title: "Drinks included",
//     price: "$30",
//     details: [
//       "Hotel ut nisan the duru",
//       "Orci miss natoque vasa ince",
//       "Clean sorem ipsum morbin",
//     ],
//   },
//   {
//     image: extraTwo,
//     title: "Drinks included",
//     price: "$30",
//     details: [
//       "Hotel ut nisan the duru",
//       "Orci miss natoque vasa ince",
//       "Clean sorem ipsum morbin",
//     ],
//   },
//   // You can add more cards here later if you want
// ];

// const ExtraService = ({ bgColor }) => {
//   const [activeIndex, setActiveIndex] = useState(0);

//   return (
//     <div
//       style={{ backgroundColor: bgColor || ExtraServiceBgColor }}
//       className="py-20 overflow-hidden"
//     >
//       <Container>
//         <Flex className={"lg:flex-row md:flex-row md:gap-1 flex-col gap-y-4"}>
//           {/* Left Info Section */}
//           <div className="bg-black lg:w-[32%] py-7 px-4">
//             <SmollTitle className={"text-primary"} smollText={"Best Prices"} />
//             <Title className={"text-white"} titleText={"Extra Services"} />
//             <Peragrap
//               className={"py-4 text-white"}
//               peraText={
//                 "The best prices for your relaxing vacation. The utanislen quam nestibulum ac quame odion elementum sceisue the aucan."
//               }
//             />
//             <Peragrap
//               className={"text-white py-4"}
//               peraText={
//                 "Orci varius natoque penatibus et magnis disney parturient monte nascete ridiculus mus nellen etesque habitant morbine."
//               }
//             />
//             <div className="flex items-center pt-6">
//               <HiOutlinePhoneArrowDownLeft className="size-12 text-primary" />
//               <div className="ml-3">
//                 <Heading
//                   className={
//                     "text-[15px] text-primary font-barlow tracking-widest"
//                   }
//                   text={"Reservation"}
//                   as={"h6"}
//                 />
//                 <Heading
//                   className={"text-[27px] text-primary font-barlow"}
//                   text={"855 1010 555"}
//                   as={"h4"}
//                 />
//               </div>
//             </div>
//           </div>

//           {/* Animated Card Slider */}
//           <div className="relative w-full lg:w-[65%] overflow-hidden">
//             <AnimatePresence mode="wait">
//               <motion.div
//                 key={activeIndex}
//                 initial={{ opacity: 0, x: 100 }}
//                 animate={{ opacity: 1, x: 0 }}
//                 exit={{ opacity: 0, x: -100 }}
//                 transition={{ duration: 0.8, ease: "easeInOut" }}
//                 className="flex justify-between gap-5"
//               >
//                 {/* Card 1 */}
//                 <div className="w-full bg-accent lg:w-[48%]">
//                   <Image
//                     className="w-full"
//                     src={cards[activeIndex].image}
//                     alt="extra-service"
//                   />
//                   <div className="px-4 py-8">
//                     <Heading
//                       className={"text-textDark text-2xl font-gilda"}
//                       text={cards[activeIndex].title}
//                       as={"h4"}
//                     />
//                     <Heading
//                       className={"text-primary text-[40px] font-gilda"}
//                       text={
//                         <>
//                           <span>{cards[activeIndex].price}</span>
//                           <span className="text-base text-secondary font-barlow">
//                             / daily
//                           </span>
//                         </>
//                       }
//                       as={"h4"}
//                     />
//                     {cards[activeIndex].details.map((d, i) => (
//                       <div key={i} className="flex items-center gap-x-1">
//                         <div className="w-[5px] h-[5px] rounded-full bg-secondary"></div>
//                         <Peragrap className={"text-black"} peraText={d} />
//                       </div>
//                     ))}
//                   </div>
//                 </div>

//                 {/* Card 2 */}
//                 <div className="w-full bg-accent lg:w-[48%]">
//                   <Image
//                     className="w-full"
//                     src={
//                       cards[(activeIndex + 1) % cards.length].image
//                     }
//                     alt="extra-service"
//                   />
//                   <div className="px-4 py-8">
//                     <Heading
//                       className={"text-textDark text-2xl font-gilda"}
//                       text={cards[(activeIndex + 1) % cards.length].title}
//                       as={"h4"}
//                     />
//                     <Heading
//                       className={"text-primary text-[40px] font-gilda"}
//                       text={
//                         <>
//                           <span>
//                             {cards[(activeIndex + 1) % cards.length].price}
//                           </span>
//                           <span className="text-base text-secondary font-barlow">
//                             / daily
//                           </span>
//                         </>
//                       }
//                       as={"h4"}
//                     />
//                     {cards[(activeIndex + 1) % cards.length].details.map(
//                       (d, i) => (
//                         <div key={i} className="flex items-center gap-x-1">
//                           <div className="w-[5px] h-[5px] rounded-full bg-secondary"></div>
//                           <Peragrap className={"text-black"} peraText={d} />
//                         </div>
//                       )
//                     )}
//                   </div>
//                 </div>
//               </motion.div>
//             </AnimatePresence>
//           </div>
//         </Flex>

//         {/* Navigation Dots */}
//         <div className="flex items-center justify-center gap-x-3 pt-15">
//           {[0, 1, 2].map((i) => (
//             <button
//               key={i}
//               onClick={() => setActiveIndex(i % cards.length)}
//               className={`w-3 h-3 rounded-full border-2 border-yellow-500 transition-all ${
//                 activeIndex === i
//                   ? "bg-yellow-500 scale-110"
//                   : "hover:bg-yellow-500"
//               }`}
//             ></button>
//           ))}
//         </div>
//       </Container>
//     </div>
//   );
// };

// export default ExtraService;

"use client";
import React from "react";
import Container from "../common/Container";
import Flex from "../common/Flex";
import Heading from "../common/Heading";
import Peragrap from "../common/Peragrap";
import { HiOutlinePhoneArrowDownLeft } from "react-icons/hi2";
import Image from "next/image";
import extraOne from "@/public/images/extraOne.png";
import extraTwo from "@/public/images/extraTwo.png";
import SmollTitle from "../common/SmollTitle";
import Title from "../common/Title";
import { ExtraServiceBgColor } from "@/app/constants/colors";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const cards = [
  {
    image: extraOne,
    title: "Room Cleaning",
    price: "$50",
    details: [
      "Hotel ut nisan the duru",
      "Orci miss natoque vasa ince",
      "Clean sorem ipsum morbin",
    ],
  },
  {
    image: extraTwo,
    title: "Drinks included",
    price: "$30",
    details: [
      "Hotel ut nisan the duru",
      "Orci miss natoque vasa ince",
      "Clean sorem ipsum morbin",
    ],
  },
  {
    image: extraTwo,
    title: "Luxury Breakfast",
    price: "$40",
    details: [
      "Fresh morning meals",
      "Healthy options available",
      "Unlimited coffee & juice",
    ],
  },
];

const ExtraService = ({ bgColor }) => {
  return (
    <div
      style={{ backgroundColor: bgColor || ExtraServiceBgColor }}
      className="py-20 overflow-hidden"
    >
      <Container>
        <Flex className="lg:flex-row md:flex-row flex-col gap-y-8 lg:gap-8 md:gap-6">
          {/* --- Left Info Section --- */}
          <div className="bg-black lg:w-[32%] md:w-[35%] py-7 px-4">
            <SmollTitle className="text-primary" smollText="Best Prices" />
            <Title className="text-white" titleText="Extra Services" />
            <Peragrap
              className="py-4 text-white"
              peraText="The best prices for your relaxing vacation. The utanislen quam nestibulum ac quame odion elementum sceisue the aucan."
            />
            <Peragrap
              className="text-white py-4"
              peraText="Orci varius natoque penatibus et magnis disney parturient monte nascete ridiculus mus nellen etesque habitant morbine."
            />
            <div className="flex items-center pt-6">
              <HiOutlinePhoneArrowDownLeft className="size-12 text-primary" />
              <div className="ml-3">
                <Heading
                  className="text-[15px] text-primary font-barlow tracking-widest"
                  text="Reservation"
                  as="h6"
                />
                <Heading
                  className="text-[27px] text-primary font-barlow"
                  text="855 1010 555"
                  as="h4"
                />
              </div>
            </div>
          </div>

          {/* --- Right Slider Section --- */}
          <div className="relative w-full lg:w-[65%]">
            <Swiper
              modules={[Pagination]}
              pagination={{ clickable: true }}
              spaceBetween={20}
              breakpoints={{
                320: { slidesPerView: 1 }, // Mobile
                768: { slidesPerView: 1 }, // Tablet
                1024: { slidesPerView: 2 }, // Desktop
              }}
              className="pb-10"
            >
              {cards.map((card, index) => (
                <SwiperSlide key={index}>
                  <div className="bg-accent shadow-md hover:shadow-lg transition-all duration-300">
                    <Image
                      className="w-full"
                      src={card.image}
                      alt={card.title}
                    />
                    <div className="px-4 py-8">
                      <Heading
                        className="text-textDark text-2xl font-gilda"
                        text={card.title}
                        as="h4"
                      />
                      <Heading
                        className="text-primary text-[40px] font-gilda"
                        text={
                          <>
                            <span>{card.price}</span>
                            <span className="text-base text-secondary font-barlow">
                              / daily
                            </span>
                          </>
                        }
                        as="h4"
                      />
                      {card.details.map((d, i) => (
                        <div key={i} className="flex items-center gap-x-1">
                          <div className="w-[5px] h-[5px] rounded-full bg-secondary"></div>
                          <Peragrap className="text-black" peraText={d} />
                        </div>
                      ))}
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </Flex>
      </Container>
    </div>
  );
};

export default ExtraService;








