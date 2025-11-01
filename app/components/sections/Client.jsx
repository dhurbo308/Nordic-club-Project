// import React from 'react'
// import Container from '../common/Container'
// import Heading from '../common/Heading'
// import Peragrap from '../common/Peragrap'
// import Image from 'next/image'
// import jumes from '@/public/images/jumes.png'
// import { IoIosStar } from "react-icons/io";
// import SmollTitle from '../common/SmollTitle'
// import Title from '../common/Title'
// import BookingForm from "../forms/BookingForm";

// const Client = () => {
//   return (
//     <>
//     <div className="bg-[url('/images/client.png')] pt-40 pb-20">
//         <Container>
//             <div className="relative lg:w-[699px] m-auto px-3 lg:px-0">
//                 <SmollTitle className={'text-white'} smollText={'Testimonials'}/>
//                 <Title className={'text-white'} titleText={"What Client's Say?"}/>
//                 <Peragrap className={'text-white py-5'} peraText={'Hotel dapibus asue metus the nec feusiate eraten miss hendreri net ve ante the lemon sanleo nectan feugiat erat hendrerit necuis ve ante otel inilla duiman at finibus viverra neca the sene on satien the miss drana inc fermen norttito sit space, mus nellentesque habitan.'}/>
//                 <div className="flex items-end gap-x-15">
//                     <div className="flex gap-x-2 items-center">
//                         <div className="">
//                             <Image src={jumes}/>
//                         </div>
//                         <div className="">
//                             <div className="flex items-center justify-center text-yellow-500 gap-x-1">
//                                 <IoIosStar className='size-3'/>
//                                 <IoIosStar className='size-3'/>
//                                 <IoIosStar className='size-3'/>
//                                 <IoIosStar className='size-3'/>
//                                 <IoIosStar className='size-3'/>
//                             </div>
//                             <Heading className={'text-base text-white font-condensed'} text={'James bond'} as={'h5'}/>
//                             <Heading className={'text-[10px] text-white font-barlow'} text={'Guest review '} as={'h6'}/>
//                         </div>
//                     </div>
//                     <div className="flex items-center gap-x-2">
//                         <div className="w-3.5 h-3.5 rounded-full border-2 border-yellow-500 hover:bg-yellow-500"></div>
//                         <div className="w-3.5 h-3.5 rounded-full border-2 border-yellow-500 hover:bg-yellow-500"></div>
//                         <div className="w-3.5 h-3.5 rounded-full border-2 border-yellow-500 hover:bg-yellow-500"></div>
//                     </div>
//                     {/* <BookingForm /> */}
//                     <div className="absolute lg:right-[-400px] lg:top-[-12px] bg-[#f6f2ed] shadow-lg w-full max-w-[400px] p-6">
//                     <SmollTitle className="text-secondary" smollText="ROOMS & SUITES" />
//                     <Heading
//                     className="text-2xl lg:text-3xl pb-3 text-textDark font-gilda"
//                     text="Hotel Booking Form"
//                     as="h4"
//                     />
//                     <BookingForm />
//                     </div>
                        
//                 </div>
                  
//             </div>
            
//         </Container>
//     </div>
//     </>
//   )
// }

// export default Client

// // import React from "react";
// // import Container from "../common/Container";
// // import Heading from "../common/Heading";
// // import Peragrap from "../common/Peragrap";
// // import Image from "next/image";
// // import jumes from "@/public/images/jumes.png";
// // import { IoIosStar } from "react-icons/io";
// // import SmollTitle from "../common/SmollTitle";
// // import Title from "../common/Title";
// // import BookingForm from "../forms/BookingForm"; // client component

// // const Client = () => {
// //   return (
// //     <div className="bg-[url('/images/client.png')] bg-cover bg-center pt-40 pb-20 relative">
// //       <Container>
// //         <div className="relative lg:w-[699px] mx-auto px-3 lg:px-0 text-center">
// //           {/* Section Titles */}
// //           <SmollTitle className="text-white" smollText="Testimonials" />
// //           <Title className="text-white" titleText="What Client's Say?" />
// //           <Peragrap
// //             className="text-white py-5"
// //             peraText="Hotel dapibus asue metus the nec feusiate eraten miss hendreri net ve ante the lemon sanleo nectan feugiat erat hendrerit necuis ve ante otel inilla duiman at finibus viverra neca the sene on satien the miss drana inc fermen norttito sit space, mus nellentesque habitan."
// //           />

// //           {/* Content Section */}
// //           <div className="flex flex-col lg:flex-row items-center justify-between gap-y-8 lg:gap-x-20">
// //             {/* Left: Client Info */}
// //             <div className="flex items-center gap-x-4">
// //               <Image src={jumes} alt="Client" className="rounded-full w-16 h-16" />
// //               <div>
// //                 <div className="flex items-center text-yellow-500 justify-center lg:justify-start gap-x-1">
// //                   {[...Array(5)].map((_, i) => (
// //                     <IoIosStar key={i} className="size-3" />
// //                   ))}
// //                 </div>
// //                 <Heading
// //                   className="text-base text-white font-condensed mt-1"
// //                   text="James Bond"
// //                   as="h5"
// //                 />
// //                 <Heading
// //                   className="text-[12px] text-white font-barlow"
// //                   text="Guest Review"
// //                   as="h6"
// //                 />
// //               </div>
// //             </div>

// //             {/* Dots (testimonial indicators) */}
// //             <div className="flex items-center justify-center gap-x-2">
// //               {[1, 2, 3].map((dot) => (
// //                 <div
// //                   key={dot}
// //                   className="w-3.5 h-3.5 rounded-full border-2 border-yellow-500 hover:bg-yellow-500 cursor-pointer"
// //                 ></div>
// //               ))}
// //             </div>

// //             {/* Right: Booking Form (client component) */}
// //             <div className="absolute lg:right-[-420px] lg:top-[-12px] bg-[#f6f2ed] shadow-xl w-full max-w-[400px] p-6 rounded-xl">
// //               <SmollTitle className="text-secondary" smollText="ROOMS & SUITES" />
// //               <Heading
// //                 className="text-2xl lg:text-3xl pb-3 text-textDark font-gilda"
// //                 text="Hotel Booking Form"
// //                 as="h4"
// //               />
// //               <BookingForm />
// //             </div>
// //           </div>
// //         </div>
// //       </Container>
// //     </div>
// //   );
// // };

// // export default Client;

//Dynamically load the Bookingform 2 whitout animation
// "use client"; // because BookingForm will be interactive (client-side)
// import React from "react";
// import Container from "../common/Container";
// import Heading from "../common/Heading";
// import Peragrap from "../common/Peragrap";
// import Image from "next/image";
// import jumes from "@/public/images/jumes.png";
// import { IoIosStar } from "react-icons/io";
// import SmollTitle from "../common/SmollTitle";
// import Title from "../common/Title";
// import dynamic from "next/dynamic";

// // Dynamically import BookingForm (to keep SSR for rest of component)
// const BookingForm = dynamic(() => import("../forms/BookingForm"), {
//   ssr: false,
// });

// const Client = ({ showBookingForm = false }) => {
//   return (
//         <div className="bg-[url('/images/client.png')] bg-cover bg-center bg-no-repeat pt-40 pb-20 relative h-auto lg:h-[550]">
//       <Container>
//         <div className="flex flex-col md:flex-row items-center md:items-start justify-between relative md:h-[520px] px-3 md:px-0">
//           {/* LEFT: Testimonial content */}
//           <div className="lg:w-[55%]">
//             <SmollTitle className="text-white" smollText="Testimonials" />
//             <Title className="text-white" titleText="What Client's Say?" />
//             <Peragrap
//               className="text-white py-5"
//               peraText="Hotel dapibus asue metus the nec feusiate eraten miss hendreri net ve ante the lemon sanleo nectan feugiat erat hendrerit necuis ve ante otel inilla duiman at finibus viverra neca the sene on satien the miss drana inc fermen norttito sit space, mus nellentesque habitan."
//             />

//             {/* Client Info */}
//             <div className="flex items-end justify-between mt-5">
//               <div className="flex gap-x-3 items-center">
//                 <Image src={jumes} alt="client" />
//                 <div>
//                   <div className="flex items-center text-yellow-500 gap-x-1">
//                     {[...Array(5)].map((_, i) => (
//                       <IoIosStar key={i} className="size-3" />
//                     ))}
//                   </div>
//                   <Heading
//                     className="text-base text-white font-condensed"
//                     text="James Bond"
//                     as="h5"
//                   />
//                   <Heading
//                     className="text-[10px] text-white font-barlow"
//                     text="Guest review"
//                     as="h6"
//                   />
//                 </div>
//               </div>

//               {/* Dots (Always Centered & Responsive) */}
//                 <div className="w-full flex justify-center items-center mt-6">
//                   <div className="flex items-center gap-x-2 md:gap-x-3 lg:gap-x-4">
//                     {[...Array(3)].map((_, i) => (
//                       <div
//                         key={i}
//                         className="
//                           w-2.5 h-2.5 
//                           md:w-3 md:h-3 
//                           lg:w-3.5 lg:h-3.5 
//                           rounded-full 
//                           border-2 border-yellow-500 
//                           hover:bg-yellow-500 
//                           transition-all duration-300
//                         "
//                       ></div>
//                     ))}
//                   </div>
//                 </div>

//             </div>
//           </div>

//           {/* RIGHT: Booking Form */}
//           {/* {showBookingForm && (
//             <div className="lg:w-[40%] mt-10 lg:mt-52 flex justify-center lg:justify-end relative ">
//               <div className="lg:absolute lg:right-0 lg:top-1/2 lg:-translate-y-1/2 ">
//                 <BookingForm variant="client" />
//               </div>
//             </div>
//           )} */}

//             {showBookingForm && (
//               <div className="md:w-[90%] mt-10 md:mt-0 flex justify-center md:justify-end relative">
//                 <div className="md:static lg:absolute lg:right-0 lg:top-1/2 lg:-translate-y-1/2">
//                   <BookingForm variant="client" />
//                 </div>
//               </div>
//             )}

//         </div>
//       </Container>
//     </div>  
//   );
// };

// export default Client;
//3 extra part
//  <div className="bg-[url('/images/client.png')] pt-40 pb-20 relative ">
//       <Container>
//         <div className="lg:w-[699px] m-auto px-3 lg:px-0 relative">
//           <SmollTitle className="text-white" smollText="Testimonials" />
//           <Title className="text-white" titleText="What Client's Say?" />
//           <Peragrap
//             className="text-white py-5"
//             peraText="Hotel dapibus asue metus the nec feusiate eraten miss hendreri net ve ante the lemon sanleo nectan feugiat erat hendrerit necuis ve ante otel inilla duiman at finibus viverra neca the sene on satien the miss drana inc fermen norttito sit space, mus nellentesque habitan."
//           />

//           {/* Client Info */}
//           <div className="flex items-end justify-between mt-5">
//             <div className="flex gap-x-3 items-center">
//               <Image src={jumes} alt="client" />
//               <div>
//                 <div className="flex items-center text-yellow-500 gap-x-1">
//                   {[...Array(5)].map((_, i) => (
//                     <IoIosStar key={i} className="size-3" />
//                   ))}
//                 </div>
//                 <Heading
//                   className="text-base text-white font-condensed"
//                   text="James Bond"
//                   as="h5"
//                 />
//                 <Heading
//                   className="text-[10px] text-white font-barlow"
//                   text="Guest review"
//                   as="h6"
//                 />
//               </div>
//             </div>

//             {/* Dots */}
//             <div className="flex items-center gap-x-2">
//               {[...Array(3)].map((_, i) => (
//                 <div
//                   key={i}
//                   className="w-3.5 h-3.5 rounded-full border-2 border-yellow-500 hover:bg-yellow-500"
//                 ></div>
//               ))}
//             </div>
//           </div>

//           {/* Only show booking form when requested (on Restaurant page) */}
//           {showBookingForm && (<BookingForm variant="client" />)}

//         </div>
//       </Container>
//     </div>
//client with animation
"use client";
import React, { useState } from "react";
import Container from "../common/Container";
import Heading from "../common/Heading";
import Peragrap from "../common/Peragrap";
import Image from "next/image";
import { IoIosStar } from "react-icons/io";
import SmollTitle from "../common/SmollTitle";
import Title from "../common/Title";
import dynamic from "next/dynamic";
import jumes from "@/public/images/jumes.png";


// Dynamically import BookingForm (client-side only)
const BookingForm = dynamic(() => import("../forms/BookingForm"), {
  ssr: false,
});

const Client = ({ showBookingForm = false }) => {
  // Store testimonials
  const testimonials = [
    {
      id: 1,
      image: jumes,
      name: "James Bond",
      role: "Guest review",
      text: "Hotel dapibus asue metus the nec feusiate eraten miss hendreri net ve ante the lemon sanleo nectan feugiat erat hendrerit necuis ve ante otel inilla duiman at finibus viverra neca the sene on satien the miss drana inc fermen norttito sit space.",
    },
    {
      id: 2,
      image: jumes,
      name: "Sophia Turner",
      role: "Traveler",
      text: "Amazing service and luxurious rooms! The staff was friendly and attentive. We had an unforgettable experience and will definitely come back again.",
    },
    {
      id: 3,
      image: jumes,
      name: "Michael Scott",
      role: "Businessman",
      text: "This hotel exceeded all expectations. Excellent service, cozy rooms, and top-notch amenities. Highly recommended for both business and leisure stays.",
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="bg-[url('/images/client.png')] bg-cover bg-center bg-no-repeat pt-40 pb-20 relative h-auto lg:h-[550px]">
      <Container>
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between relative md:h-[520px] px-3 md:px-0 overflow-hidden">
          {/* LEFT: Testimonial Slider */}
          <div className="lg:w-[55%] relative overflow-hidden">
            <div
              className="flex transition-transform duration-700 ease-in-out"
              style={{ transform: `translateX(-${activeIndex * 100}%)` }}
            >
              {testimonials.map((testimonial) => (
                <div
                  key={testimonial.id}
                  className="min-w-full transition-opacity duration-500"
                >
                  <SmollTitle className="text-white" smollText="Testimonials" />
                  <Title
                    className="text-white"
                    titleText="What Client's Say?"
                  />
                  <Peragrap
                    className="text-white py-5"
                    peraText={testimonial.text}
                  />

                  {/* Client Info */}
                  <div className="flex items-end justify-between mt-5">
                    <div className="flex gap-x-3 items-center">
                      <Image
                        src={testimonial.image}
                        alt={testimonial.name}
                        width={60}
                        height={60}
                        className="rounded-full"
                      />
                      <div>
                        <div className="flex items-center text-yellow-500 gap-x-1">
                          {[...Array(5)].map((_, i) => (
                            <IoIosStar key={i} className="size-3" />
                          ))}
                        </div>
                        <Heading
                          className="text-base text-white font-condensed"
                          text={testimonial.name}
                          as="h5"
                        />
                        <Heading
                          className="text-[10px] text-white font-barlow"
                          text={testimonial.role}
                          as="h6"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Dots (Pagination) */}
            <div className="w-full flex justify-center items-center mt-8">
              <div className="flex items-center gap-x-3">
                {testimonials.map((_, i) => (
                  <div
                    key={i}
                    onClick={() => setActiveIndex(i)}
                    className={`w-3 h-3 rounded-full border-2 border-yellow-500 cursor-pointer transition-all duration-300 ${
                      i === activeIndex
                        ? "bg-yellow-500 scale-110"
                        : "hover:bg-yellow-500/70"
                    }`}
                  ></div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT: Booking Form */}
          {showBookingForm && (
            <div className="md:w-[90%] mt-10 md:mt-0 flex justify-center md:justify-end relative">
              <div className="md:static lg:absolute lg:right-0 lg:top-1/2 lg:-translate-y-1/2">
                <BookingForm variant="client" />
              </div>
            </div>
          )}
        </div>
      </Container>
    </div>
  );
};

export default Client;
