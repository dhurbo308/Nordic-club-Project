// import React from 'react'
// import Container from '../common/Container'
// import Flex from '../common/Flex'
// import Image from 'next/image'
// import serviceOne from '@/public/images/serviceOne.png'
// import serviceTwo from '@/public/images/serviceTwo.png'
// import serviceThree from '@/public/images/serviceThree.png'
// import serviceFour from '@/public/images/serviceFour.png'
// import Heading from '../common/Heading'
// import Peragrap from '../common/Peragrap'
// import Button from '../common/Button'
// import SmollTitle from '../common/SmollTitle'
// import { ServiceBgColor } from '@/app/constants/colors'


// const Service = () => {
//   return (
//     <>
//     <div style={{ backgroundColor: ServiceBgColor }} className="py-15">
//         <Container>
//             <div className="">
//             <Flex className={'lg:flex-row flex-col'}>
//                 <div className="lg:w-[50%] w-full">
//                     <Image className='w-full h-[343px]' src={serviceOne} alt='serviceOne.png'/>
//                 </div>
//                 <div className="lg:w-[50%] px-5 py-15 bg-accent">
//                     <SmollTitle className={'text-secondary'} smollText={'Our Services'}/>
//                     <Heading className={'text-3xl text-textDark font-gilda py-5'} text={'The Restaurant'} as={'h4'}/>
//                     <Peragrap className={'text-secondary pb-5'} peraText={'Restaurant inilla duiman at elit finibus viverra nec a lacus themo the nesudea seneoice misuscipit non sagie the fermen ziverra tristiue duru the ivite dianne onen nivami acsestion augue artine.'}/>
//                     <Button className={'bg-primary px-6 py-2'} btnText={'LEARNMORE'}/>
//                 </div>
//             </Flex>
//             <Flex className={'lg:flex-row-reverse  flex-col pt-5'}>
//                 <div className="lg:w-[50%] w-full">
//                     <Image className='w-full h-[343px]' src={serviceTwo} alt='serviceTwo.png'/>
//                 </div>
//                 <div className="lg:w-[50%] px-5 py-18 bg-accent">
//                     <Heading className={'text-3xl text-textDark font-gilda py-5'} text={'Spa Center'} as={'h4'}/>
//                     <Peragrap className={'text-secondary pb-5'} peraText={'Restaurant inilla duiman at elit finibus viverra nec a lacus themo the nesudea seneoice misuscipit non sagie the fermen ziverra tristiue duru the ivite dianne onen nivami acsestion augue artine.'}/>
//                     <Button className={'bg-primary px-6 py-2'} btnText={'LEARNMORE'}/>
//                 </div>
//             </Flex>
//             <Flex className={'lg:flex-row flex-col pt-5'}>
//                 <div className="lg:w-[50%] w-full">
//                     <Image className='w-full h-[343px]' src={serviceThree} alt='serviceThree.png'/>
//                 </div>
//                 <div className="lg:w-[50%] w-full px-5 py-18 bg-accent">
//                     <Heading className={'text-3xl text-textDark font-gilda py-5'} text={'Fitness Center'} as={'h4'}/>
//                     <Peragrap className={'text-secondary pb-5'} peraText={'Restaurant inilla duiman at elit finibus viverra nec a lacus themo the nesudea seneoice misuscipit non sagie the fermen ziverra tristiue duru the ivite dianne onen nivami acsestion augue artine.'}/>
//                     <Button className={'bg-primary px-6 py-2'} btnText={'LEARNMORE'}/>
//                 </div>
//             </Flex>
//             <Flex className={'flex-col lg:flex-row-reverse pt-5'}>
//                 <div className="lg:w-[50%] w-full">
//                     <Image className='w-full h-[343px]' src={serviceFour} alt='serviceFour.png'/>
//                 </div>
//                 <div className="lg:w-[50%] px-5 py-18 bg-accent">
//                     <Heading className={'text-3xl text-textDark font-gilda py-5'} text={'The Health Club & Pool'} as={'h4'}/>
//                     <Peragrap className={'text-secondary pb-5'} peraText={'Restaurant inilla duiman at elit finibus viverra nec a lacus themo the nesudea seneoice misuscipit non sagie the fermen ziverra tristiue duru the ivite dianne onen nivami acsestion augue artine.'}/>
//                     <Button className={'bg-primary px-6 py-2'} btnText={'LEARNMORE'}/>
//                 </div>
//             </Flex>
//             </div>
//         </Container>
//     </div>
//     </>
//   )
// }

// export default Service

//Whitout animation
// import React from 'react'
// import Container from '../common/Container'
// import Flex from '../common/Flex'
// import Image from 'next/image'
// import Link from 'next/link' // Import Link from Next.js
// import serviceOne from '@/public/images/serviceOne.png'
// import serviceTwo from '@/public/images/serviceTwo.png'
// import serviceThree from '@/public/images/serviceThree.png'
// import serviceFour from '@/public/images/serviceFour.png'
// import Heading from '../common/Heading'
// import Peragrap from '../common/Peragrap'
// import Button from '../common/Button'
// import SmollTitle from '../common/SmollTitle'
// import { ServiceBgColor } from '@/app/constants/colors'

// const Service = () => {
//   return (
//     <div style={{ backgroundColor: ServiceBgColor }} className="py-15">
//       <Container>
//         {/* Service 1 - Restaurant */}
//         <Flex className="lg:flex-row flex-col">
//           <div className="lg:w-[50%] w-full">
//             <Image className="w-full h-[343px] hover:scale-105 transition-transform duration-500" src={serviceOne} alt="Restaurant Service" />
//           </div>
//           <div className="lg:w-[50%] px-5 py-15 bg-accent">
//             <SmollTitle className="text-secondary" smollText="Our Services" />
//             <Heading className="text-3xl text-textDark font-gilda py-5" text="The Restaurant" as="h4" />
//             <Peragrap
//               className="text-secondary pb-5"
//               peraText="Restaurant inilla duiman at elit finibus viverra nec a lacus themo the nesudea seneoice misuscipit non sagie..."
//             />
//             <Link href="/restaurant">
//               <Button className="bg-primary px-6 py-2 hover:bg-transparent hover:text-primary hover:border-primary border transition-all duration-300" btnText="LEARN MORE" />
//             </Link>
//           </div>
//         </Flex>

//         {/* Service 2 - Spa */}
//         <Flex className="lg:flex-row-reverse flex-col pt-5">
//           <div className="lg:w-[50%] w-full">
//             <Image className="w-full h-[343px] hover:scale-105 transition-transform duration-500" src={serviceTwo} alt="Spa Center" />
//           </div>
//           <div className="lg:w-[50%] px-5 py-18 bg-accent">
//             <Heading className="text-3xl text-textDark font-gilda py-5" text="Spa Center" as="h4" />
//             <Peragrap
//               className="text-secondary pb-5"
//               peraText="Relax and unwind at our Spa Center. Offering the best treatments to refresh your mind and body."
//             />
//             <Link href="/spa">
//               <Button className="bg-primary px-6 py-2 hover:bg-transparent hover:text-primary hover:border-primary border transition-all duration-300" btnText="LEARN MORE" />
//             </Link>
//           </div>
//         </Flex>

//         {/* Service 3 - Fitness Center */}
//         <Flex className="lg:flex-row flex-col pt-5">
//           <div className="lg:w-[50%] w-full">
//             <Image className="w-full h-[343px] hover:scale-105 transition-transform duration-500" src={serviceThree} alt="Fitness Center" />
//           </div>
//           <div className="lg:w-[50%] w-full px-5 py-18 bg-accent">
//             <Heading className="text-3xl text-textDark font-gilda py-5" text="Fitness Center" as="h4" />
//             <Peragrap
//               className="text-secondary pb-5"
//               peraText="Stay fit during your stay! Our gym features modern equipment and a relaxing atmosphere."
//             />
//             <Link href="/">
//               <Button className="bg-primary px-6 py-2 hover:bg-transparent hover:text-primary hover:border-primary border transition-all duration-300" btnText="LEARN MORE" />
//             </Link>
//           </div>
//         </Flex>

//         {/* Service 4 - Health Club & Pool */}
//         <Flex className="flex-col lg:flex-row-reverse pt-5">
//           <div className="lg:w-[50%] w-full">
//             <Image className="w-full h-[343px] hover:scale-105 transition-transform duration-500" src={serviceFour} alt="Health Club & Pool" />
//           </div>
//           <div className="lg:w-[50%] px-5 py-18 bg-accent">
//             <Heading className="text-3xl text-textDark font-gilda py-5" text="The Health Club & Pool" as="h4" />
//             <Peragrap
//               className="text-secondary pb-5"
//               peraText="Dive into luxury! Enjoy a relaxing swim or a session at our fully-equipped health club."
//             />
//             <Link href="/">
//               <Button className="bg-primary px-6 py-2 hover:bg-transparent hover:text-primary hover:border-primary border transition-all duration-300" btnText="LEARN MORE" />
//             </Link>
//           </div>
//         </Flex>
//       </Container>
//     </div>
//   )
// }

// export default Service
//Our Service with animation
"use client";
import React from "react";
import Container from "../common/Container";
import Flex from "../common/Flex";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion"; // import Framer Motion
import serviceOne from "@/public/images/serviceOne.png";
import serviceTwo from "@/public/images/serviceTwo.png";
import serviceThree from "@/public/images/serviceThree.png";
import serviceFour from "@/public/images/serviceFour.png";
import Heading from "../common/Heading";
import Peragrap from "../common/Peragrap";
import Button from "../common/Button";
import SmollTitle from "../common/SmollTitle";
import { ServiceBgColor } from "@/app/constants/colors";

const slideVariants = (direction = "left") => ({
  hidden: {
    opacity: 0,
    x: direction === "left" ? -100 : 100, // slide from left or right
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
});

const Service = () => {
  return (
    <div
      style={{ backgroundColor: ServiceBgColor }}
      className="py-15 overflow-hidden"
    >
      <Container>
        {/* Service 1 - Restaurant */}
        <Flex className="lg:flex-row flex-col items-center">
          <motion.div
            className="lg:w-[50%] w-full"
            variants={slideVariants("left")}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.3 }}
          >
            <Image
              className="w-full h-[343px] hover:scale-105 transition-transform duration-500"
              src={serviceOne}
              alt="Restaurant Service"
            />
          </motion.div>

          <motion.div
            className="lg:w-[50%] px-5 py-15 bg-accent"
            variants={slideVariants("right")}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.3 }}
          >
            <SmollTitle className="text-secondary" smollText="Our Services" />
            <Heading
              className="text-3xl text-textDark font-gilda py-5"
              text="The Restaurant"
              as="h4"
            />
            <Peragrap
              className="text-secondary pb-5"
              peraText="Restaurant inilla duiman at elit finibus viverra nec a lacus themo the nesudea seneoice misuscipit non sagie..."
            />
            <Link href="/restaurant">
              <Button className="bg-primary px-6 py-2 hover:bg-transparent hover:text-primary hover:border-primary border transition-all duration-300" btnText="LEARN MORE" />
            </Link>
          </motion.div>
        </Flex>

        {/* Service 2 - Spa */}
        <Flex className="lg:flex-row-reverse flex-col items-center pt-5">
          <motion.div
            className="lg:w-[50%] w-full"
            variants={slideVariants("right")}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.3 }}
          >
            <Image
              className="w-full h-[343px] hover:scale-105 transition-transform duration-500"
              src={serviceTwo}
              alt="Spa Center"
            />
          </motion.div>

          <motion.div
            className="lg:w-[50%] px-5 py-18 bg-accent"
            variants={slideVariants("left")}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.3 }}
          >
            <Heading
              className="text-3xl text-textDark font-gilda py-5"
              text="Spa Center"
              as="h4"
            />
            <Peragrap
              className="text-secondary pb-5"
              peraText="Relax and unwind at our Spa Center. Offering the best treatments to refresh your mind and body."
            />
            <Link href="/spa">
              <Button className="bg-primary px-6 py-2 hover:bg-transparent hover:text-primary hover:border-primary border transition-all duration-300" btnText="LEARN MORE" />
            </Link>
          </motion.div>
        </Flex>

        {/* Service 3 - Fitness Center */}
        <Flex className="lg:flex-row flex-col items-center pt-5">
          <motion.div
            className="lg:w-[50%] w-full"
            variants={slideVariants("left")}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.3 }}
          >
            <Image
              className="w-full h-[343px] hover:scale-105 transition-transform duration-500"
              src={serviceThree}
              alt="Fitness Center"
            />
          </motion.div>

          <motion.div
            className="lg:w-[50%] w-full px-5 py-18 bg-accent"
            variants={slideVariants("right")}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.3 }}
          >
            <Heading
              className="text-3xl text-textDark font-gilda py-5"
              text="Fitness Center"
              as="h4"
            />
            <Peragrap
              className="text-secondary pb-5"
              peraText="Stay fit during your stay! Our gym features modern equipment and a relaxing atmosphere."
            />
            <Link href="/">
              <Button className="bg-primary px-6 py-2 hover:bg-transparent hover:text-primary hover:border-primary border transition-all duration-300" btnText="LEARN MORE" />
            </Link>
          </motion.div>
        </Flex>

        {/* Service 4 - Health Club & Pool */}
        <Flex className="flex-col lg:flex-row-reverse items-center pt-5">
          <motion.div
            className="lg:w-[50%] w-full"
            variants={slideVariants("right")}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.3 }}
          >
            <Image
              className="w-full h-[343px] hover:scale-105 transition-transform duration-500"
              src={serviceFour}
              alt="Health Club & Pool"
            />
          </motion.div>

          <motion.div
            className="lg:w-[50%] px-5 py-18 bg-accent"
            variants={slideVariants("left")}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.3 }}
          >
            <Heading
              className="text-3xl text-textDark font-gilda py-5"
              text="The Health Club & Pool"
              as="h4"
            />
            <Peragrap
              className="text-secondary pb-5"
              peraText="Dive into luxury! Enjoy a relaxing swim or a session at our fully-equipped health club."
            />
            <Link href="/">
              <Button className="bg-primary px-6 py-2 hover:bg-transparent hover:text-primary hover:border-primary border transition-all duration-300" btnText="LEARN MORE" />
            </Link>
          </motion.div>
        </Flex>
      </Container>
    </div>
  );
};

export default Service;

