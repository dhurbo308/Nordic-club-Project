// import React from 'react'
// import Container from '../common/Container'
// import Image from 'next/image'
// import pattnerOne from '@/public/images/pattnerOne.png'
// import pattnerTow from '@/public/images/pattnerTwo.png'
// import PattnerThree from '@/public/images/pattnerThree.png'
// import PattnerFour from '@/public/images/pattnerFour.png'
// import { PartnerBgColor } from '@/app/constants/colors'


// const Pattner = () => {
//   return (
//     <>
//     <div style={{ backgroundColor: PartnerBgColor}} className="lg:py-10 pt-20 ">
//         <Container>
//             <div className='flex items-center gap-x-10'>
//                 {[pattnerOne, pattnerTow, PattnerThree, PattnerFour].map((item, index)=>(
//                     <div className="" key={index}>
//                         <Image src={item}/>
//                     </div>
//                 ))}
//             </div>
//         </Container>
//     </div>
//     </>
//   )
// }

// export default Pattner
"use client";
import React from "react";
import Container from "../common/Container";
import Image from "next/image";
import pattnerOne from "@/public/images/pattnerOne.png";
import pattnerTwo from "@/public/images/pattnerTwo.png";
import pattnerThree from "@/public/images/pattnerThree.png";
import pattnerFour from "@/public/images/pattnerFour.png";
import { PartnerBgColor } from "@/app/constants/colors";

const Pattner = () => {
  const partners = [pattnerOne, pattnerTwo, pattnerThree, pattnerFour];

  return (
    <div
      style={{ backgroundColor: PartnerBgColor }}
      className="sm:py-16 overflow-hidden"
    >
      <Container>
        {/* Outer box defines visible area */}
        <div className="relative overflow-hidden w-full max-w-[700px]  h-[100px] sm:h-[120px] md:h-[140px] flex items-center justify-center">
          {/* The moving row */}
          <div className="flex w-max animate-conveyor gap-x-8 sm:gap-x-10 items-center">
            {[...partners, ...partners].map((item, index) => (
              <div key={index} className="flex-shrink-0 flex items-center justify-center">
                <Image
                  src={item}
                  alt={`Partner ${index + 1}`}
                  className="w-[80px] sm:w-[120px] md:w-[150px] h-auto object-contain opacity-90 hover:opacity-100 transition-opacity duration-300"
                />
              </div>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
};

export default Pattner;



