// import React from "react";
// import Container from "../../common/Container";
// import facilitiesDetails1 from "@/public/images/facilitiesDetails1.png";
// import facilitiesDetails2 from "@/public/images/facilitiesDetails2.png";
// import facilitiesDetails3 from "@/public/images/facilitiesDetails3.png";
// import facilitiesDetails4 from "@/public/images/facilitiesDetails4.png";
// import facilitiesDetails5 from "@/public/images/facilitiesDetails5.png";
// import facilitiesDetails6 from "@/public/images/facilitiesDetails6.png";
// import Image from "next/image";
// import SmollTitle from "../../common/SmollTitle";
// import Title from "../../common/Title";

// const HotelFacilities = () => {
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
//         <div
//           className="
//             flex flex-col
//             items-center text-center
//             md:items-start md:text-left
//             md:pl-12 lg:pb-10 xl:pl-15
//           "
//         >
          

//           {/* Small Subtitle */}
//           <SmollTitle
//             className="text-black/50 text-lg md:text-base tracking-wider mb-2"
//             smollText="Our services"
//           />

//           {/* Main Title */}
//           <Title
//             className="text-black text-5xl md:text-5xl lg:text-[46px] leading-snug"
//             titleText="Hotel facilities"
//           />
//         </div>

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

// export default HotelFacilities;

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
import SmollTitle from "../../common/SmollTitle";
import Title from "../../common/Title";
import { motion } from "framer-motion"; // 🪄 Import Framer Motion

const HotelFacilities = () => {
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

  // ✨ Animation variants
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2, // delay between each card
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
        {/* Heading Section */}
        <div
          className="
            flex flex-col
            items-center text-center
            md:items-start md:text-left
            md:pl-12 lg:pb-10 xl:pl-15
          "
        >
          <SmollTitle
            className="text-black/50 text-lg md:text-base tracking-wider mb-2"
            smollText="Our services"
          />
          <Title
            className="text-black text-5xl md:text-5xl lg:text-[46px] leading-snug"
            titleText="Hotel facilities"
          />
        </div>

        {/* Image Grid with Animation */}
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
              className="relative overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300"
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

export default HotelFacilities;
