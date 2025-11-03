// "use client";
// import React, { useState, useEffect, useRef } from "react";
// import Flex from "../common/Flex";
// import Heading from "../common/Heading";
// import Image from "next/image";
// import Button from "../common/Button";
// import { BsChevronDown } from "react-icons/bs";
// import calender from "@/public/images/calender.png";
// import DatePicker from "react-datepicker";
// import "react-datepicker/dist/react-datepicker.css";

// const ExtraBookingForm = () => {
//   const [checkIn, setCheckIn] = useState(null);
//   const [checkOut, setCheckOut] = useState(null);
//   const [adults, setAdults] = useState(1);
//   const [children, setChildren] = useState(0);
//   const [rooms, setRoom] = useState(1);
//   const [showAdultMenu, setShowAdultMenu] = useState(false);
//   const [showChildrenMenu, setShowChildrenMenu] = useState(false);
//   const [showRoomMenu, setRoomMenu] = useState(false);

//   const adultMenuRef = useRef(null);
//   const childrenMenuRef = useRef(null);
//   const roomMenuRef = useRef(null);
  

//   useEffect(() => {
//     const handleClickOutside = (e) => {
//       if (adultMenuRef.current && !adultMenuRef.current.contains(e.target))
//         setShowAdultMenu(false);
//       if (childrenMenuRef.current && !childrenMenuRef.current.contains(e.target))
//         setShowChildrenMenu(false);
//       if (roomMenuRef.current && !roomMenuRef.current.contains(e.target))
//         setRoomMenu(false);
//     };
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   const handleSubmit = () => {
//     console.log({ checkIn, checkOut, adults, children });
//   };

//   return (
//     <div className="lg:mb-20">
//       <Flex className="flex-col md:flex-wrap md:flex-row md:justify-center md:items-center lg:flex-row lg:justify-center lg:items-center gap-2">
//         {/* Check In */}
//         <div className="relative bg-white w-full md:w-[45%] lg:w-[18%] p-4 hover:bg-primary group cursor-pointer mt-10 lg:mt-0">
//           <Flex className="justify-between items-center">
//             <DatePicker
//               selected={checkIn}
//               onChange={(date) => setCheckIn(date)}
//               placeholderText="Check In"
//               dateFormat="dd/MM/yyyy"
//               minDate={new Date()}
//               className="text-sm text-gray-700 outline-none border-none w-full bg-transparent placeholder-black cursor-pointer"
//             />
//             <Image src={calender} alt="calendar" />
//           </Flex>
//         </div>

//         {/* Check Out */}
//         <div className="relative bg-white w-full md:w-[45%] md:mt-9 lg:mt-0 lg:w-[18%] p-4 hover:bg-primary group cursor-pointer">
//           <Flex className="justify-between items-center">
//             <DatePicker
//               selected={checkOut}
//               onChange={(date) => setCheckOut(date)}
//               placeholderText="Check Out"
//               dateFormat="dd/MM/yyyy"
//               minDate={checkIn || new Date()}
//               className="text-sm text-gray-700 outline-none border-none w-full bg-transparent placeholder-black cursor-pointer"
//             />
//             <Image src={calender} alt="calendar" />
//           </Flex>
//         </div>

//         {/* Adults */}
//         <div
//           ref={adultMenuRef}
//           className="relative bg-white w-full md:w-[30%] lg:w-[18%] p-4 flex items-center justify-between hover:bg-primary group cursor-pointer"
//           onClick={() => setShowAdultMenu(!showAdultMenu)}
//         >
//           <Heading
//             className="text-base text-black font-condensed group-hover:text-white"
//             text={`${adults} Adult${adults > 1 ? "s" : ""}`}
//             as={"h5"}
//           />
//           <BsChevronDown className="lg:size-5 group-hover:text-white" />
//           {showAdultMenu && (
//             <div className="absolute top-full left-0 bg-white shadow-lg rounded-lg mt-2 w-full z-20">
//               {[1, 2, 3, 4].map((num) => (
//                 <div
//                   key={num}
//                   onClick={() => {
//                     setAdults(num);
//                     setShowAdultMenu(false);
//                   }}
//                   className="p-2 hover:bg-[#AB8A62] cursor-pointer hover:text-white text-black"
//                 >
//                   {num} Adult{num > 1 ? "s" : ""}
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>

//         {/* Children */}
//         <div
//           ref={childrenMenuRef}
//           className="relative bg-white w-full md:w-[30%] lg:w-[18%] p-4 flex items-center justify-between hover:bg-primary group cursor-pointer"
//           onClick={() => setShowChildrenMenu(!showChildrenMenu)}
//         >
//           <Heading
//             className="text-base text-black font-condensed group-hover:text-white"
//             text={`${children} Children`}
//             as={"h5"}
//           />
//           <BsChevronDown className="lg:size-5 group-hover:text-white" />
//           {showChildrenMenu && (
//             <div className="absolute top-full left-0 bg-white shadow-lg rounded-lg mt-2 w-full z-20">
//               {[0, 1, 2, 3, 4].map((num) => (
//                 <div
//                   key={num}
//                   onClick={() => {
//                     setChildren(num);
//                     setShowChildrenMenu(false);
//                   }}
//                   className="p-2 hover:bg-[#AB8A62] cursor-pointer text-black hover:text-white"
//                 >
//                   {num} Children
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>
        

//         {/* Submit Button */}
//         <div
//           className="bg-primary w-full md:w-[30%] lg:w-[18%] p-4 text-center hover:bg-black/90 group cursor-pointer"
//           onClick={handleSubmit}
//         >
//           <Heading
//             className="text-base text-white font-condensed tracking-wide"
//             text={"CHECK AVAILABILITY"}
//             as={"h5"}
//           />
//         </div>
//       </Flex>
//     </div>
//   );
// };

// export default ExtraBookingForm;

"use client";
import React, { useState, useEffect, useRef } from "react";
import Flex from "../common/Flex";
import Heading from "../common/Heading";
import Image from "next/image";
import { BsChevronDown } from "react-icons/bs";
import calender from "@/public/images/calender.png";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

const ExtraBookingForm = () => {
  const [checkIn, setCheckIn] = useState(null);
  const [checkOut, setCheckOut] = useState(null);
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [rooms, setRoom] = useState(1);

  const [showAdultMenu, setShowAdultMenu] = useState(false);
  const [showChildrenMenu, setShowChildrenMenu] = useState(false);
  const [showRoomMenu, setRoomMenu] = useState(false);

  const adultMenuRef = useRef(null);
  const childrenMenuRef = useRef(null);
  const roomMenuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (adultMenuRef.current && !adultMenuRef.current.contains(e.target))
        setShowAdultMenu(false);
      if (childrenMenuRef.current && !childrenMenuRef.current.contains(e.target))
        setShowChildrenMenu(false);
      if (roomMenuRef.current && !roomMenuRef.current.contains(e.target))
        setRoomMenu(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSubmit = () => {
    console.log({ checkIn, checkOut, adults, children, rooms });
  };

  return (
    <div className="lg:mb-20">
      {/* Outer wrapper for flexible responsiveness */}
      <div
        className="
          flex flex-col gap-2 mt-0
          md:flex-wrap md:flex-row md:justify-center md:items-center
          lg:flex-nowrap lg:flex-row lg:justify-center lg:items-center
        "
      >
        {/* Check In */}
        <div className="relative bg-white w-full md:w-[48%] lg:w-[16%] p-4 hover:bg-primary group cursor-pointer">
          <Flex className="justify-between items-center">
            <DatePicker
              selected={checkIn}
              onChange={(date) => setCheckIn(date)}
              placeholderText="Check In"
              dateFormat="dd/MM/yyyy"
              minDate={new Date()}
              className="text-sm text-gray-700 outline-none border-none w-full bg-transparent placeholder-black cursor-pointer"
            />
            <Image src={calender} alt="calendar" />
          </Flex>
        </div>

        {/* Check Out */}
        <div className="relative bg-white w-full md:w-[48%] lg:w-[16%] p-4 hover:bg-primary group cursor-pointer">
          <Flex className="justify-between items-center">
            <DatePicker
              selected={checkOut}
              onChange={(date) => setCheckOut(date)}
              placeholderText="Check Out"
              dateFormat="dd/MM/yyyy"
              minDate={checkIn || new Date()}
              className="text-sm text-gray-700 outline-none border-none w-full bg-transparent placeholder-black cursor-pointer"
            />
            <Image src={calender} alt="calendar" />
          </Flex>
        </div>

        {/* Adults */}
        <div
          ref={adultMenuRef}
          className="relative bg-white w-full md:w-[48%] lg:w-[16%] p-4 flex items-center justify-between hover:bg-primary group cursor-pointer"
          onClick={() => setShowAdultMenu(!showAdultMenu)}
        >
          <Heading
            className="text-base text-black font-condensed group-hover:text-white"
            text={`${adults} Adult${adults > 1 ? "s" : ""}`}
            as={"h5"}
          />
          <BsChevronDown className="lg:size-5 group-hover:text-white" />
          {showAdultMenu && (
            <div className="absolute top-full left-0 bg-white shadow-lg rounded-lg mt-2 w-full z-20">
              {[1, 2, 3, 4].map((num) => (
                <div
                  key={num}
                  onClick={() => {
                    setAdults(num);
                    setShowAdultMenu(false);
                  }}
                  className="p-2 hover:bg-[#AB8A62] cursor-pointer hover:text-white text-black"
                >
                  {num} Adult{num > 1 ? "s" : ""}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Children */}
        <div
          ref={childrenMenuRef}
          className="relative bg-white w-full md:w-[48%] lg:w-[16%] p-4 flex items-center justify-between hover:bg-primary group cursor-pointer"
          onClick={() => setShowChildrenMenu(!showChildrenMenu)}
        >
          <Heading
            className="text-base text-black font-condensed group-hover:text-white"
            text={`${children} Children`}
            as={"h5"}
          />
          <BsChevronDown className="lg:size-5 group-hover:text-white" />
          {showChildrenMenu && (
            <div className="absolute top-full left-0 bg-white shadow-lg rounded-lg mt-2 w-full z-20">
              {[0, 1, 2, 3, 4].map((num) => (
                <div
                  key={num}
                  onClick={() => {
                    setChildren(num);
                    setShowChildrenMenu(false);
                  }}
                  className="p-2 hover:bg-[#AB8A62] cursor-pointer text-black hover:text-white"
                >
                  {num} Children
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Room */}
        <div
          ref={roomMenuRef}
          className="relative bg-white w-full md:w-[48%] lg:w-[16%] p-4 flex items-center justify-between hover:bg-primary group cursor-pointer"
          onClick={() => setRoomMenu(!showRoomMenu)}
        >
          <Heading
            className="text-base text-black font-condensed group-hover:text-white"
            text={`${rooms} Room${rooms > 1 ? "s" : ""}`}
            as={"h5"}
          />
          <BsChevronDown className="lg:size-5 group-hover:text-white" />
          {showRoomMenu && (
            <div className="absolute top-full left-0 bg-white shadow-lg rounded-lg mt-2 w-full z-20">
              {[1, 2, 3, 4].map((num) => (
                <div
                  key={num}
                  onClick={() => {
                    setRoom(num);
                    setRoomMenu(false);
                  }}
                  className="p-2 hover:bg-[#AB8A62] cursor-pointer text-black hover:text-white"
                >
                  {num} Room{num > 1 ? "s" : ""}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Submit Button */}
        <div
          className="bg-primary w-full md:w-[48%] lg:w-[16%] p-4 text-center hover:bg-black/90 group cursor-pointer"
          onClick={handleSubmit}
        >
          <Heading
            className="text-base text-white font-condensed tracking-wide"
            text={"CHECK AVAILABILITY"}
            as={"h5"}
          />
        </div>
      </div>
    </div>
  );
};

export default ExtraBookingForm;

