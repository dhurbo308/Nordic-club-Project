//without animation
// import React from "react";
// import Container from "../../common/Container";
// import Image from "next/image";
// import Button from "../../common/Button";
// import Heading from "../../common/Heading";
// import Peragrap from "../../common/Peragrap";
// import SmollTitle from "../../common/SmollTitle";
// import roomImg from "@/public/images/roomFive.png";
// import { RoomPromotionalBgColor } from "@/app/constants/colors";

// const rooms = [
//   {
//     id: 1,
//     price: "50$/Night",
//     title: "Junior Suite",
//     desc: "Spacious, bright guestrooms with tasteful furnishing, wooden floor and panoramic windows from the ceiling to the floor.",
//     img: roomImg,
//   },
//   {
//     id: 2,
//     price: "200$/Night",
//     title: "Family Room",
//     desc: "Spacious, bright guestrooms with tasteful furnishing, wooden floor and panoramic windows from the ceiling to the floor.",
//     img: roomImg,
//   },
//   {
//     id: 3,
//     price: "120$/Night",
//     title: "Double Room",
//     desc: "Spacious, bright guestrooms with tasteful furnishing, wooden floor and panoramic windows from the ceiling to the floor.",
//     img: roomImg,
//   },
//   {
//     id: 4,
//     price: "300$/Night",
//     title: "Deluxe Room",
//     desc: "Spacious, bright guestrooms with tasteful furnishing, wooden floor and panoramic windows from the ceiling to the floor.",
//     img: roomImg,
//   },
// ];

// const RoomPromotional = () => {
//   return (
//     <div style={{ backgroundColor: RoomPromotionalBgColor }} className="py-24">
//       <Container>
//         <div className="space-y-32">
//           {rooms.map((room, index) => {
//             const isEven = index % 2 !== 0; // true for 2nd, 4th, etc.

//             return (
//               <div
//                 key={room.id}
//                 className={`relative flex flex-col lg:flex-row items-center ${
//                   isEven ? "lg:flex-row-reverse" : ""
//                 }`}
//               >
//                 {/* Content Box */}
//                 <div
//                  className={`lg:w-[45%] w-full bg-white px-10 py-12 shadow-[0_4px_20px_rgba(0,0,0,0.08)] relative z-10
//                         ${
//                             isEven
//                             ? "lg:-ml-[8%] text-left lg:translate-y-6"
//                             : "lg:-mr-[8%] text-left lg:translate-y-6"
//                         } lg:-mt-10`}
//                 >
//                     {(() => {
//                             const [amount, unit] = room.price.split("/"); // "50$" | "Night"
//                             return (
//                             <div className="flex items-baseline space-x-[3px] pb-2">
//                                 <span className="text-[#B0814F] text-[19px] font-semibold leading-none tracking-wide">
//                                 {amount}
//                                 </span>
//                                 <span className="text-[#A5A5A5] text-[13px] font-normal relative -top-[2px]">
//                                 /{unit}
//                                 </span>
//                             </div>
//                             );
//                         })()}
//                   <Heading
//                     className="text-[28px] font-gilda text-textDark pt-2"
//                     text={room.title}
//                     as="h4"
//                   />
//                   <Peragrap
//                     className="text-secondary pt-3 pb-8 leading-relaxed"
//                     peraText={room.desc}
//                   />
//                   <div className="flex justify-end">
//                     <Button
//                         className="bg-[#B0814F] text-white px-8 py-2 text-sm uppercase tracking-wide hover:bg-transparent hover:text-[#B0814F] hover:border-[#B0814F] border transition-all duration-300"
//                         btnText="Learn More"
//                     />
//                   </div>
//                 </div>

//                 {/* Image Box */}
//                 <div className="lg:w-1/2 w-full relative z-0">
//                   <Image
//                     className="w-full h-[400px] object-cover shadow-md"
//                     src={room.img}
//                     alt={room.title}
//                   />
//                 </div>
//               </div>
//             );
//           })}
//         </div>
//       </Container>
//     </div>
//   );
// };

// export default RoomPromotional;

"use client";
import React from "react";
import { motion } from "framer-motion";
import Container from "../../common/Container";
import Image from "next/image";
import Button from "../../common/Button";
import Heading from "../../common/Heading";
import Peragrap from "../../common/Peragrap";
import roomImg from "@/public/images/roomFive.png";
import { RoomPromotionalBgColor } from "@/app/constants/colors";

const rooms = [
  {
    id: 1,
    price: "50$/Night",
    title: "Junior Suite",
    desc: "Spacious, bright guestrooms with tasteful furnishing, wooden floor and panoramic windows from the ceiling to the floor.",
    img: roomImg,
  },
  {
    id: 2,
    price: "200$/Night",
    title: "Family Room",
    desc: "Spacious, bright guestrooms with tasteful furnishing, wooden floor and panoramic windows from the ceiling to the floor.",
    img: roomImg,
  },
  {
    id: 3,
    price: "120$/Night",
    title: "Double Room",
    desc: "Spacious, bright guestrooms with tasteful furnishing, wooden floor and panoramic windows from the ceiling to the floor.",
    img: roomImg,
  },
  {
    id: 4,
    price: "300$/Night",
    title: "Deluxe Room",
    desc: "Spacious, bright guestrooms with tasteful furnishing, wooden floor and panoramic windows from the ceiling to the floor.",
    img: roomImg,
  },
];

// Framer Motion variants for animation
const slideUpVariant = {
  hidden: { opacity: 0, y: 80 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

const RoomPromotional = () => {
  return (
    <div
      style={{ backgroundColor: RoomPromotionalBgColor }}
      className="py-24"
    >
      <Container>
        <div className="space-y-32">
          {rooms.map((room, index) => {
            const isEven = index % 2 !== 0;

            return (
              <div
                key={room.id}
                className={`relative flex flex-col lg:flex-row items-center ${
                  isEven ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Content Box with animation */}
                <motion.div
                  className={`lg:w-[45%] w-full bg-white px-10 py-12 shadow-[0_4px_20px_rgba(0,0,0,0.08)] relative z-10
                        ${
                          isEven
                            ? "lg:-ml-[8%] text-left lg:translate-y-6"
                            : "lg:-mr-[8%] text-left lg:translate-y-6"
                        } lg:-mt-10`}
                  variants={slideUpVariant}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.3 }}
                >
                  {(() => {
                    const [amount, unit] = room.price.split("/");
                    return (
                      <div className="flex items-baseline space-x-[3px] pb-2">
                        <span className="text-[#B0814F] text-[19px] font-semibold leading-none tracking-wide">
                          {amount}
                        </span>
                        <span className="text-[#A5A5A5] text-[13px] font-normal relative -top-[2px]">
                          /{unit}
                        </span>
                      </div>
                    );
                  })()}
                  <Heading
                    className="text-[28px] font-gilda text-textDark pt-2"
                    text={room.title}
                    as="h4"
                  />
                  <Peragrap
                    className="text-secondary pt-3 pb-8 leading-relaxed"
                    peraText={room.desc}
                  />
                  <div className="flex justify-end">
                    {/* <Button
                      className="bg-[#B0814F] text-white px-8 py-2 text-sm uppercase tracking-wide hover:bg-black/90 hover:text-white hover:border-[#B0814F] border transition-all duration-300"
                      btnText="Book now"
                    /> */}
                    <button
                        onClick={() => {
                          const section = document.getElementById("search-room");
                          if (section) {
                            section.scrollIntoView({ behavior: "smooth" });
                          }
                        }}
                        className="bg-[#B0814F] text-white px-8 py-2 text-sm uppercase w-[55%] md:w-[25%] lg:w-[35%]  hover:bg-black/90 hover:text-white hover:border-[#B0814F] border transition-all duration-300"
                      >
                        Book now
                    </button>
                  </div>
                </motion.div>

                {/* Image Box with animation */}
                <motion.div
                  className="lg:w-1/2 w-full relative z-0"
                  variants={slideUpVariant}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.3 }}
                >
                  <Image
                    className="w-full h-[400px] object-cover shadow-md hover:scale-105 transition-transform duration-500"
                    src={room.img}
                    alt={room.title}
                  />
                </motion.div>
              </div>
            );
          })}
        </div>
      </Container>
    </div>
  );
};

export default RoomPromotional;


