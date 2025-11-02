// 'use client';
// import React from 'react';
// import Image from 'next/image';
// import Container from '../../common/Container';
// import image1 from  '@/public/images/roomOne.png';
// import image2 from  '@/public/images/roomTwo.png';
// import image3 from  '@/public/images/roomThree.png';
// import image4 from  '@/public/images/roomFour.png';
// import image5 from  '@/public/images/roomFive.png';

// const rooms = [
//   { id: 1, name: 'Junior Room', price: 150, image: image1, },
//   { id: 2, name: 'Family Room', price: 200, image: image2, },
//   { id: 3, name: 'Double Room', price: 190, image: image3, },
//   { id: 4, name: 'Double Room', price: 200, image:image4, },
//   { id: 5, name: 'Superior Room', price: 150, image: image5, },
// ];

// const BookingRoom = () => {
//   return (
//     <div className='py-24'>
//         <Container>
//             <div className="max-w-[1440px] mx-auto px-6">
                
//                 {/* Room Cards Grid */}
//                 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 justify-items-center">
//                 {rooms.map((room) => (
//                     <div
//                     key={room.id}
//                     className="relative w-full max-w-[344px] h-[460px] rounded-[16px] overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.05)] group"
//                     >
//                     {/* Room Image */}
//                     <Image
//                         src={room.image}
//                         alt={room.name}
//                         fill
//                         className="object-cover transition-transform duration-500 group-hover:scale-105"
//                     />

//                     {/* Overlay */}
//                     <div className="absolute inset-0 bg-black/20 group-hover:bg-black/35 transition-all duration-300"></div>

//                     {/* Price + Name */}
//                     <div className="absolute bottom-6 left-6 text-white drop-shadow-md">
//                         <p className="text-sm tracking-wide opacity-90">
//                         ${room.price}/NIGHT
//                         </p>
//                         <h3 className="text-[20px] font-medium">{room.name}</h3>
//                     </div>

//                     {/* BOOK Tag */}
//                     <div className="absolute top-6 right-[-26px] bg-[#1C1C1C] px-[10px] py-[4px] rotate-90">
//                         <span className="text-[12px] font-medium tracking-[2px] text-white">
//                         BOOK
//                         </span>
//                     </div>
//                     </div>
//                 ))}
//                 </div>
//             </div>

//         </Container>
//     </div>
    
      
    
//   );
// };

// export default BookingRoom;

//2
// 'use client';
// import React from 'react';
// import Image from 'next/image';
// import Container from '../../common/Container';
// import Link from 'next/link';

// // Import images
// import image1 from '@/public/images/roomOne.png';
// import image2 from '@/public/images/roomTwo.png';
// import image3 from '@/public/images/roomThree.png';
// import image4 from '@/public/images/roomFour.png';
// import image5 from '@/public/images/roomFive.png';

// const rooms = [
//   { id: 1, name: 'Junior Room', price: 150, image: image1 },
//   { id: 2, name: 'Family Room', price: 200, image: image2 },
//   { id: 3, name: 'Double Room', price: 190, image: image3 },
//   { id: 4, name: 'Deluxe Room', price: 200, image: image4 },
//   { id: 5, name: 'Superior Room', price: 150, image: image5 },
// ];

// const BookingRoom = () => {
//   return (
//     <div className="py-24">
//       <Container>
//         <div className="max-w-[1440px] mx-auto px-6">
//           {/* Room Cards Grid */}
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 justify-items-center">
//             {rooms.map((room) => (
//               <div
//                 key={room.id}
//                 className="relative w-full max-w-[344px] rounded-[16px] overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.05)] group"
//               >
//                 {/* Fixed image container (VERY IMPORTANT) */}
//                 <div className="relative w-full h-[460px]">
//                   <Image
//                     src={room.image}
//                     alt={room.name}
//                     fill
//                     className="object-cover transition-transform duration-500 group-hover:scale-105"
//                     sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
//                   />
//                 </div>

//                 {/* Overlay */}
//                 <div className="absolute inset-0 bg-black/20 group-hover:bg-black/35 transition-all duration-300"></div>

//                 {/* Text content */}
//                 <div className="absolute bottom-6 left-6 text-white drop-shadow-md z-10">
//                   <p className="text-sm tracking-wide opacity-90">
//                     ${room.price}/NIGHT
//                   </p>
//                   <h3 className="text-[20px] font-medium">{room.name}</h3>
//                 </div>

//                 {/* BOOK Tag */}
//                 <Link
//                   href={`/roomes/${room.id}`}
//                   className="absolute top-6 right-[-26px] bg-[#1C1C1C] px-[10px] py-[4px] rotate-90 cursor-pointer hover:bg-[#B0814F] transition-all duration-300 z-10"
//                 >
//                   <span className="text-[12px] font-medium tracking-[2px] text-white">
//                     BOOK
//                   </span>
//                 </Link>
//               </div>
//             ))}
//           </div>
//         </div>
//       </Container>
//     </div>
//   );
// };

// export default BookingRoom;

import React from "react";
import Container from "../../common/Container";
import Image from "next/image";
import bookingRoomOne from "@/public/images/bookingRoomOne.png";
import bookingRoomTwo from "@/public/images/bookingRoomTwo.png";
import bookingRoomThree from "@/public/images/bookingRoomThree.png";
import roomFour from "@/public/images/roomFour.png";
import roomFive from "@/public/images/roomFive.png";
import Heading from "../../common/Heading";
import Button from "../../common/Button";
import Link from "next/link";
import { FaArrowRightLong } from "react-icons/fa6";


const BookingRoom = () => {
  const roomsRow1 = [
    { img: bookingRoomOne, title: "Junior Room", price: "150$/NIGHT" ,detailsLink:"/roomes" },
    { img: bookingRoomTwo, title: "Family Room", price: "200$/NIGHT",detailsLink:"/roomes" },
    { img: bookingRoomThree, title: "Double Room", price: "250$/NIGHT",detailsLink:"/roomes" },
  ];

  const roomsRow2 = [
    { img: roomFour, title: "Double Room", price: "200$/NIGHT", detailsLink:"/roomes" },
    { img: roomFive, title: "Superior Room", price: "150$/NIGHT", detailsLink:"/roomes" },
  ];

  return (
    <section className="bg-white py-16 md:py-24 lg:py-28">
      <Container>
        {/* --- FIRST ROW (3 ROOMS) --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-3 lg:px-0">
          {roomsRow1.map((room, i) => (
            <div
              key={i}
              className="relative overflow-hidden group"
            >
              <Image
                src={room.img}
                alt={room.title}
                className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                priority
              />
                {/* Overlay    */}
                  <div
                      className="
                        absolute inset-0 
                        bg-black/20 
                        flex flex-col  justify-end 
                        pb-5
                        transition-opacity duration-500
                       opacity-100 sm:opacity-0 sm:group-hover:opacity-100"
                  >
                   
                   <div className=" flex flex-row justify-end" >
                    <Link href={room.detailsLink}>
                    
                    <div className=" hover:text-primary">DETAILS  </div>
                    <FaArrowRightLong className=" text-white hover:text-primary"/> 
                    </Link>
                   </div>
                             
                  </div>

              <Link href={"/roomes/room2"}>
              {/* Book Button */}
              <Button
                btnText="Book"
                className="absolute top-4 right-4 md:top-6 md:right-6 bg-transparent border border-white text-white text-xs md:text-sm font-gilda px-4 py-2 rotate-270 hover:bg-primary hover:text-white transition-all duration-300"
              />
              </Link>
              {/* Price */}
              <Heading
                className="absolute bottom-10 left-5 md:left-8 text-white text-sm md:text-lg lg:text-[22px] font-gilda"
                text={room.price}
                as="h6"
              />

              {/* Title */}
              <Heading
                className="absolute bottom-4 left-5 md:left-8 text-white text-base md:text-xl lg:text-[27px] font-gilda"
                text={room.title}
                as="h3"
              />
            </div>
          ))}
        </div>

        {/* --- SECOND ROW (2 ROOMS) --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10 px-3 lg:px-0">
          {roomsRow2.map((room, i) => (
            <div
              key={i}
              className="relative overflow-hidden group"
            >
              <Image
                src={room.img}
                alt={room.title}
                className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                priority
              />

              {/* Overlay    */}
                  <div
                      className="
                        absolute inset-0 
                        bg-black/20 
                        flex flex-col  justify-end 
                        pb-5
                        transition-opacity duration-500
                       opacity-100 sm:opacity-0 sm:group-hover:opacity-100"
                  >
                   
                   <div className=" flex flex-row justify-end" >
                    <Link href={room.detailsLink}>
                     <div className="hover:text-primary">DETAILS </div>
                     <FaArrowRightLong className="text-white hover:text-primary"/>
                     </Link>
                   </div>            
                  </div>

              {/* Book Button */}
              <Link href={"/roomes/room2"}>
              <Button
                btnText="Book"
                className="absolute top-4 right-4 md:top-6 md:right-6 bg-transparent border border-white text-white text-xs md:text-sm font-gilda px-4 py-2 rotate-270 hover:bg-primary hover:text-white transition-all duration-300"
              />
              </Link>

              {/* Price */}
              <Heading
                className="absolute bottom-10 left-5 md:left-8 text-white text-sm md:text-lg lg:text-[22px] font-gilda"
                text={room.price}
                as="h6"
              />

              {/* Title */}
              <Heading
                className="absolute bottom-4 left-5 md:left-8 text-white text-base md:text-xl lg:text-[27px] font-gilda"
                text={room.title}
                as="h3"
              />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default BookingRoom;

