// import React from "react";
// import Container from "../../common/Container";
// import facilitiesDetails1 from "@/public/images/facilitiesDetails1.png"
// import facilitiesDetails2 from "@/public/images/facilitiesDetails2.png"
// import facilitiesDetails3 from "@/public/images/facilitiesDetails3.png"
// import facilitiesDetails4 from "@/public/images/facilitiesDetails4.png"
// import facilitiesDetails5 from "@/public/images/facilitiesDetails5.png"
// import facilitiesDetails6 from "@/public/images/facilitiesDetails6.png"
// import Flex from "../../common/Flex";
// import Image from 'next/image'

// const FacilitiesDetails=()=>{
//     const image1=[facilitiesDetails1,facilitiesDetails2,facilitiesDetails3]
//     const image2=[facilitiesDetails4,facilitiesDetails5,facilitiesDetails6]

//     const title1=["facilitiesDetails1","facilitiesDetails2","facilitiesDetails3"]
//     const title2=["facilitiesDetails4","facilitiesDetails5","facilitiesDetails6"]
//     return(
//         <>
//         <div className="bg-[#F8F5F0] pt-20 pb-25">
//             <Container>
//                 <div className="px-3">
//                     <Flex className=" sm:flex-col md:flex-row">
//                         {image1.map((item,index)=>(
//                             <div key={index} className="w-full lg:w-[32%] relative pt-20 lg:pt-0 ">
//                                 <Image className="w-full" src={item} alt={title1[index]}/>
//                             </div>
//                         ))}  
//                     </Flex>
//                 </div>

//                 <div className="px-3 mt-15">
//                     <Flex>
//                         {image2.map((item,index)=>(
//                             <div key={index} className="w-full lg:w-[32%] relative pt-20 lg:pt-0">
//                                 <Image className="w-full" src={item} alt={title2[index]}/>
//                             </div>
//                         ))}  
//                     </Flex>
//                 </div>

//             </Container>
//         </div>
//         </>
//     )
// }
// export default FacilitiesDetails
//Without animation
// import React from "react";
// import Container from "../../common/Container";
// import facilitiesDetails1 from "@/public/images/facilitiesDetails1.png";
// import facilitiesDetails2 from "@/public/images/facilitiesDetails2.png";
// import facilitiesDetails3 from "@/public/images/facilitiesDetails3.png";
// import facilitiesDetails4 from "@/public/images/facilitiesDetails4.png";
// import facilitiesDetails5 from "@/public/images/facilitiesDetails5.png";
// import facilitiesDetails6 from "@/public/images/facilitiesDetails6.png";
// import Image from "next/image";

// const FacilitiesDetails = () => {
//   const images = [
//     facilitiesDetails1,
//     facilitiesDetails2,
//     facilitiesDetails3,
//     facilitiesDetails4,
//     facilitiesDetails5,
//     facilitiesDetails6,
//   ];

//   const titles = [
//     "facilitiesDetails1",
//     "facilitiesDetails2",
//     "facilitiesDetails3",
//     "facilitiesDetails4",
//     "facilitiesDetails5",
//     "facilitiesDetails6",
//   ];

//   return (
//     <div className="bg-[#F8F5F0] py-20">
//       <Container>
//         <div className="px-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//           {images.map((item, index) => (
//             <div
//               key={index}
//               className="relative overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300"
//             >
//               <Image
//                 className="w-full h-auto object-cover"
//                 src={item}
//                 alt={titles[index]}
//                 placeholder="blur"
//               />
//             </div>
//           ))}
//         </div>
//       </Container>
//     </div>
//   );
// };

// export default FacilitiesDetails;

//With animation
"use client";
import React from "react";
import Container from "../../common/Container";
import facilitiesDetails1 from "@/public/images/facilitiesDetails1.png";
import facilitiesDetails2 from "@/public/images/facilitiesDetails2.png";
import facilitiesDetails3 from "@/public/images/facilitiesDetails3.png";
import facilitiesDetails4 from "@/public/images/facilitiesDetails4.png";
import facilitiesDetails5 from "@/public/images/facilitiesDetails5.png";
import facilitiesDetails6 from "@/public/images/facilitiesDetails6.png";
import Image from "next/image";
import { motion } from "framer-motion";

const FacilitiesDetails = () => {
  const images = [
    facilitiesDetails1,
    facilitiesDetails2,
    facilitiesDetails3,
    facilitiesDetails4,
    facilitiesDetails5,
    facilitiesDetails6,
  ];

  const titles = [
    "facilitiesDetails1",
    "facilitiesDetails2",
    "facilitiesDetails3",
    "facilitiesDetails4",
    "facilitiesDetails5",
    "facilitiesDetails6",
  ];

  // --- Animation Variants ---
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2, // delay between each child
      },
    },
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 60 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1.0, ease: "easeOut" },
    },
  };

  return (
    <div className="bg-[#F8F5F0] py-20 overflow-hidden">
      <Container>
        {/* Parent motion container controls stagger timing */}
        <motion.div
          className="px-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {images.map((item, index) => (
            <motion.div
              key={index}
              className="relative overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300 "
              variants={fadeUp}
            >
              <Image
                className="w-full h-auto object-cover"
                src={item}
                alt={titles[index]}
                placeholder="blur"
              />
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </div>
  );
};

export default FacilitiesDetails;


