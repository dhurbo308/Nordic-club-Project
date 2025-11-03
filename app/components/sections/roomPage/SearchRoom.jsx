// import React from "react";
// import Container from "../../common/Container";
// import { SearchRoomBgColor } from "@/app/constants/colors";
// import Flex from "../../common/Flex";
// import Heading from "../../common/Heading";
// import SmollTitle from "../../common/SmollTitle";
// import Image from "next/image";
// import calender from "@/public/images/calender.png";
// import { BsChevronDown } from "react-icons/bs";
// import Title from "../../common/Title";

// const SearchRoom = () => {
//   return (
    
//     <div style={{ backgroundColor: SearchRoomBgColor}} className="lg:py-10 pt-20">
//       <Container>
//         {/* Titles */}
//         <div className="max-w-[820px] mr-5 text-left mb-8">
//           <SmollTitle className={'text-[#AB8A62] py-5 pl-1'} smollText={'Availability'}/>
//           <Title className="text-black mr-2" titleText="Search Rooms"/> 
//         </div>

//         {/* Search bar */}
//         <form className="w-full mb-15">
//           <div className="bg-white shadow-sm p-4 lg:p-5 flex flex-wrap gap-3 items-center">
//             {/* Check in */}
//             <div className="flex items-center bg-white w-full sm:w-[18%] lg:w-[20%] p-2  transition group">
//               <div className="flex-1">
//                 <label htmlFor="checkin" className="sr-only">Check in</label>
//                 <input
//                   id="checkin"
//                   name="checkin"
//                   type="date"
//                   className="w-full bg-transparent outline-none text-sm lg:text-black placeholder:text-textDark"
//                 />
//               </div>
//               <div className="ml-3 hidden lg:block">
//                 <Image src={calender} alt="calendar" width={22} height={22} />
//               </div>
              

//             </div>

//             {/* Check out */}
//             <div className="flex items-center bg-white w-full sm:w-[20%] lg:w-[20%] p-2 rounded transition group">
//               <div className="flex-1">
//                 <label htmlFor="checkout" className="sr-only">Check out</label>
//                 <input
//                   id="checkout"
//                   name="checkout"
//                   type="date"
//                   className="w-full bg-transparent outline-none text-sm lg:text-black placeholder:text-textDark"
//                 />
//               </div>
//               <div className="ml-3 hidden lg:block">
//                 <Image src={calender} alt="calendar" width={22} height={22} />
//               </div>
//             </div>

//             {/* Adults */}
//             <div className="bg-white w-full sm:w-[18%] lg:w-[20%] p-2 rounded transition flex items-center">
//               <label htmlFor="adults" className="sr-only">Adults</label>
//               <select
//                 id="adults"
//                 name="adults"
//                 defaultValue="1"
//                 className="w-full bg-transparent outline-none text-sm lg:text-black"
//               >
//                 <option value="1">1 Adult</option>
//                 <option value="2">2 Adults</option>
//                 <option value="3">3 Adults</option>
//                 <option value="4">4 Adults</option>
//               </select>
//               {/* <BsChevronDown className="ml-3 text-lg text-textDark" /> */}
//             </div>

//             {/* Children */}
//             <div className="bg-white w-full sm:w-[18%] lg:w-[20%] p-2 rounded transition flex items-center">
//               <label htmlFor="children" className="sr-only">Children</label>
//               <select
//                 id="children"
//                 name="children"
//                 className="w-full bg-transparent outline-none text-sm lg:text-black"
//               >
//                 <option selected >Children</option>
//                 <option value="0" >0 Children</option>
//                 <option value="1">1 Child</option>
//                 <option value="2">2 Children</option>
//                 <option value="3">3 Children</option>
//               </select>
//               {/* <BsChevronDown className="ml-3 text-lg text-textDark" /> */}
//             </div>

//             {/* Action button */}
//             <div className="w-full sm:w-auto lg:ml-auto">
//               <button
//                 type="submit"
//                 className="w-full sm:w-auto bg-[#AB8A62] text-white font-condensed uppercase tracking-widest py-3 px-6 hover:opacity-95 transition"
//               >
//                 Check In
//               </button>
//             </div>
//           </div>

//         </form>
//       </Container>
//       </div>
    
//   );
// };

// export default SearchRoom;
//2 fix the checkin and check out 
// "use client"
// import React, { useState } from "react";
// import Container from "../../common/Container";
// import { SearchRoomBgColor } from "@/app/constants/colors";
// import SmollTitle from "../../common/SmollTitle";
// import Title from "../../common/Title";
// import Image from "next/image";
// import calender from "@/public/images/calender.png";

// const SearchRoom = () => {
//   const [checkInType, setCheckInType] = useState("text");
//   const [checkOutType, setCheckOutType] = useState("text");

//   return (
//     <div style={{ backgroundColor: SearchRoomBgColor }} className="lg:py-10 pt-20">
//       <Container>
//         {/* Titles */}
//         <div className="max-w-[820px] mr-5 text-left mb-8">
//           <SmollTitle className={"text-[#AB8A62] py-5 pl-1"} smollText={"Availability"} />
//           <Title className="text-black mr-2" titleText="Search Rooms" />
//         </div>

//         {/* Search bar */}
//         <form className="w-full mb-15">
//           <div className="bg-white shadow-sm p-4 lg:p-5 flex flex-wrap gap-3 items-center">
            
//             {/* Check in */}
//             <div className="flex items-center bg-white w-full sm:w-[18%] lg:w-[20%] p-2 transition group">
//               <div className="flex-1">
//                 <label htmlFor="checkin" className="sr-only">Check in</label>
//                 <input
//                   id="checkin"
//                   name="checkin"
//                   type={checkInType}
//                   onFocus={() => setCheckInType("date")}
//                   onBlur={(e) => !e.target.value && setCheckInType("text")}
//                   placeholder="Check in"
//                   className="w-full bg-transparent outline-none text-sm lg:text-black placeholder:text-textDark"
//                 />
//               </div>
//               <div className="ml-3 hidden lg:block">
//                 <Image src={calender} alt="calendar" width={22} height={22} />
//               </div>
//             </div>

//             {/* Check out */}
//             <div className="flex items-center bg-white w-full sm:w-[20%] lg:w-[20%] p-2 rounded transition group">
//               <div className="flex-1">
//                 <label htmlFor="checkout" className="sr-only">Check out</label>
//                 <input
//                   id="checkout"
//                   name="checkout"
//                   type={checkOutType}
//                   onFocus={() => setCheckOutType("date")}
//                   onBlur={(e) => !e.target.value && setCheckOutType("text")}
//                   placeholder="Check out"
//                   className="w-full bg-transparent outline-none text-sm lg:text-black placeholder:text-textDark"
//                 />
//               </div>
//               <div className="ml-3 hidden lg:block">
//                 <Image src={calender} alt="calendar" width={22} height={22} />
//               </div>
//             </div>

//             {/* Adults */}
//             <div className="bg-white w-full sm:w-[18%] lg:w-[20%] p-2 rounded transition flex items-center">
//               <label htmlFor="adults" className="sr-only">Adults</label>
//               <select
//                 id="adults"
//                 name="adults"
//                 defaultValue="1"
//                 className="w-full bg-transparent outline-none text-sm lg:text-black"
//               >
//                 <option value="1">1 Adult</option>
//                 <option value="2">2 Adults</option>
//                 <option value="3">3 Adults</option>
//                 <option value="4">4 Adults</option>
//               </select>
//             </div>

//             {/* Children */}
//             <div className="bg-white w-full sm:w-[18%] lg:w-[20%] p-2 rounded transition flex items-center">
//               <label htmlFor="children" className="sr-only">Children</label>
//               <select
//                 id="children"
//                 name="children"
//                 className="w-full bg-transparent outline-none text-sm lg:text-black"
//               >
//                 <option selected>Children</option>
//                 <option value="0">0 Children</option>
//                 <option value="1">1 Child</option>
//                 <option value="2">2 Children</option>
//                 <option value="3">3 Children</option>
//               </select>
//             </div>

//             {/* Action button */}
//             <div className="w-full sm:w-auto lg:ml-auto">
//               <button
//                 type="submit"
//                 className="w-full sm:w-auto bg-[#AB8A62] text-white font-condensed uppercase tracking-widest py-3 px-6 hover:opacity-95 transition"
//               >
//                 Check In
//               </button>
//             </div>
//           </div>
//         </form>
//       </Container>
//     </div>
//   );
// };

// export default SearchRoom;

// "use client";

// import React, { useState } from "react";
// import { Listbox } from "@headlessui/react";
// import Container from "../../common/Container";
// import { SearchRoomBgColor } from "@/app/constants/colors";
// import SmollTitle from "../../common/SmollTitle";
// import Title from "../../common/Title";
// import Image from "next/image";
// import { ChevronUpDownIcon } from "@heroicons/react/24/outline";
// import calender from "@/public/images/calender.png";

// const adultsOptions = [
//   { value: "1", label: "1 Adult" },
//   { value: "2", label: "2 Adults" },
//   { value: "3", label: "3 Adults" },
//   { value: "4", label: "4 Adults" },
// ];

// const childrenOptions = [
//   { value: "0", label: "0 Children" },
//   { value: "1", label: "1 Child" },
//   { value: "2", label: "2 Children" },
//   { value: "3", label: "3 Children" },
// ];

// const SearchRoom = () => {
//   const [checkInType, setCheckInType] = useState("text");
//   const [checkOutType, setCheckOutType] = useState("text");

//   const [selectedAdult, setSelectedAdult] = useState(adultsOptions[0]);
//   const [selectedChild, setSelectedChild] = useState(childrenOptions[0]);

//   return (
//     <div id="search-room" style={{ backgroundColor: SearchRoomBgColor }} className="lg:py-10 pt-20">
//       <Container>
//         {/* Titles */}
//         <div className="max-w-[820px] mr-5 text-left mb-8">
//           <SmollTitle className={"text-[#AB8A62] py-5 pl-1"} smollText={"Availability"} />
//           <Title className="text-black mr-2" titleText="Search Rooms" />
//         </div>

//         {/* Search bar */}
//         <form className="w-full mb-15">
//           <div className="bg-white shadow-sm p-4 lg:p-5 flex flex-wrap gap-3 items-center">
//             {/* Check in */}
//             <div className="flex items-center bg-white w-full sm:w-[18%] lg:w-[20%] p-2 transition group">
//               <div className="flex-1">
//                 <label htmlFor="checkin" className="sr-only">Check in</label>
//                 <input
//                   id="checkin"
//                   name="checkin"
//                   type={checkInType}
//                   onFocus={() => setCheckInType("date")}
//                   onBlur={(e) => !e.target.value && setCheckInType("text")}
//                   placeholder="Check in"
//                   className="w-full bg-transparent outline-none text-sm lg:text-black placeholder:text-textDark"
//                 />
//               </div>
//               <div className="ml-3 hidden lg:block">
//                 <Image src={calender} alt="calendar" width={22} height={22} />
//               </div>
//             </div>

//             {/* Check out */}
//             <div className="flex items-center bg-white w-full sm:w-[20%] lg:w-[20%] p-2 rounded transition group">
//               <div className="flex-1">
//                 <label htmlFor="checkout" className="sr-only">Check out</label>
//                 <input
//                   id="checkout"
//                   name="checkout"
//                   type={checkOutType}
//                   onFocus={() => setCheckOutType("date")}
//                   onBlur={(e) => !e.target.value && setCheckOutType("text")}
//                   placeholder="Check out"
//                   className="w-full bg-transparent outline-none text-sm lg:text-black placeholder:text-textDark"
//                 />
//               </div>
//               <div className="ml-3 hidden lg:block">
//                 <Image src={calender} alt="calendar" width={22} height={22} />
//               </div>
//             </div>

//             {/* Adults Dropdown */}
//             <div className="w-full sm:w-[18%] lg:w-[20%]">
//               <Listbox value={selectedAdult} onChange={setSelectedAdult}>
//                 <div className="relative">
//                   <Listbox.Button className="relative w-full cursor-pointer rounded bg-[#f2f2f2] py-2 pl-3 pr-10 text-left text-sm text-black hover:bg-[#e6d6bc] transition">
//                     {selectedAdult.label}
//                     <ChevronUpDownIcon className="absolute right-2 top-2.5 h-5 w-5 text-gray-500" />
//                   </Listbox.Button>

//                   <Listbox.Options className="absolute mt-1 max-h-60 w-full overflow-auto rounded bg-white shadow-lg focus:outline-none z-10">
//                     {adultsOptions.map((option) => (
//                       <Listbox.Option
//                         key={option.value}
//                         value={option}
//                         className={({ active }) =>
//                           `cursor-pointer select-none px-3 py-2 text-sm ${
//                             active ? "bg-[#AB8A62] text-white" : "text-gray-800"
//                           }`
//                         }
//                       >
//                         {option.label}
//                       </Listbox.Option>
//                     ))}
//                   </Listbox.Options>
//                 </div>
//               </Listbox>
//             </div>

//             {/* Children Dropdown */}
//             <div className="w-full sm:w-[18%] lg:w-[20%]">
//               <Listbox value={selectedChild} onChange={setSelectedChild}>
//                 <div className="relative">
//                   <Listbox.Button className="relative w-full cursor-pointer rounded bg-[#f2f2f2] py-2 pl-3 pr-10 text-left text-sm text-black hover:bg-[#e6d6bc] transition">
//                     {selectedChild.label}
//                     <ChevronUpDownIcon className="absolute right-2 top-2.5 h-5 w-5 text-gray-500" />
//                   </Listbox.Button>

//                   <Listbox.Options className="absolute mt-1 max-h-60 w-full overflow-auto rounded bg-white shadow-lg focus:outline-none z-10">
//                     {childrenOptions.map((option) => (
//                       <Listbox.Option
//                         key={option.value}
//                         value={option}
//                         className={({ active }) =>
//                           `cursor-pointer select-none px-3 py-2 text-sm ${
//                             active ? "bg-[#AB8A62] text-white" : "text-gray-800"
//                           }`
//                         }
//                       >
//                         {option.label}
//                       </Listbox.Option>
//                     ))}
//                   </Listbox.Options>
//                 </div>
//               </Listbox>
//             </div>

//             {/* Action button */}
//             <div className="w-full sm:w-auto lg:ml-auto">
//               <button
//                 type="submit"
//                 className="w-full sm:w-auto bg-[#AB8A62] text-white font-condensed uppercase tracking-widest py-3 px-6 hover:bg-black/90 hover:opacity-95 transition"
//               >
//                 Check In
//               </button>
//             </div>
//           </div>
//         </form>
//       </Container>
//     </div>
//   );
// };

// export default SearchRoom;

"use client";

import React, { useState } from "react";
import { Listbox } from "@headlessui/react";
import Container from "../../common/Container";
import { SearchRoomBgColor } from "@/app/constants/colors";
import SmollTitle from "../../common/SmollTitle";
import Title from "../../common/Title";
import Image from "next/image";
import { ChevronUpDownIcon } from "@heroicons/react/24/outline";
import calender from "@/public/images/calender.png";

const adultsOptions = [
  { value: "1", label: "1 Adult" },
  { value: "2", label: "2 Adults" },
  { value: "3", label: "3 Adults" },
  { value: "4", label: "4 Adults" },
];

const childrenOptions = [
  { value: "0", label: "0 Children" },
  { value: "1", label: "1 Child" },
  { value: "2", label: "2 Children" },
  { value: "3", label: "3 Children" },
];

const roomOptions = [
  { value: "1", label: "1 Room" },
  { value: "2", label: "2 Rooms" },
  { value: "3", label: "3 Rooms" },
  { value: "4", label: "4 Rooms" },
];

const SearchRoom = () => {
  const [checkInType, setCheckInType] = useState("text");
  const [checkOutType, setCheckOutType] = useState("text");

  const [selectedAdult, setSelectedAdult] = useState(adultsOptions[0]);
  const [selectedChild, setSelectedChild] = useState(childrenOptions[0]);
  const [selectedRoom, setSelectedRoom] = useState(roomOptions[0]);

  return (
    <div
      id="search-room"
      style={{ backgroundColor: SearchRoomBgColor }}
      className="lg:py-10 pt-20"
    >
      <Container>
        {/* Titles */}
        <div className="max-w-[820px] mr-5 text-left mb-8">
          <SmollTitle
            className="text-[#AB8A62] py-5 pl-1"
            smollText="Availability"
          />
          <Title className="text-black mr-2" titleText="Search Rooms" />
        </div>

        {/* Search Form */}
        <form className="w-full mb-15">
          <div
            className="
              bg-white shadow-sm p-4 lg:p-5 
              flex flex-col gap-3
              sm:flex-wrap sm:flex-row sm:justify-start
              md:flex-wrap md:flex-row md:justify-center
              lg:flex-nowrap lg:flex-row lg:items-center
            "
          >
            {/* Check In */}
            <div className="flex items-center bg-white w-full sm:w-[48%] lg:w-[16%] p-2 transition group">
              <div className="flex-1">
                <label htmlFor="checkin" className="sr-only">
                  Check in
                </label>
                <input
                  id="checkin"
                  name="checkin"
                  type={checkInType}
                  onFocus={() => setCheckInType("date")}
                  onBlur={(e) => !e.target.value && setCheckInType("text")}
                  placeholder="Check in"
                  className="w-full bg-transparent outline-none text-sm lg:text-black placeholder:text-textDark"
                />
              </div>
              <div className="ml-3 hidden lg:block">
                <Image src={calender} alt="calendar" width={22} height={22} />
              </div>
            </div>

            {/* Check Out */}
            <div className="flex items-center bg-white w-full sm:w-[48%] lg:w-[16%] p-2 rounded transition group">
              <div className="flex-1">
                <label htmlFor="checkout" className="sr-only">
                  Check out
                </label>
                <input
                  id="checkout"
                  name="checkout"
                  type={checkOutType}
                  onFocus={() => setCheckOutType("date")}
                  onBlur={(e) => !e.target.value && setCheckOutType("text")}
                  placeholder="Check out"
                  className="w-full bg-transparent outline-none text-sm lg:text-black placeholder:text-textDark"
                />
              </div>
              <div className="ml-3 hidden lg:block">
                <Image src={calender} alt="calendar" width={22} height={22} />
              </div>
            </div>

            {/* Adults Dropdown */}
            <div className="w-full sm:w-[48%] lg:w-[16%]">
              <Listbox value={selectedAdult} onChange={setSelectedAdult}>
                <div className="relative">
                  <Listbox.Button className="relative w-full cursor-pointer rounded bg-[#f2f2f2] py-2 pl-3 pr-10 text-left text-sm text-black hover:bg-[#e6d6bc] transition">
                    {selectedAdult.label}
                    <ChevronUpDownIcon className="absolute right-2 top-2.5 h-5 w-5 text-gray-500" />
                  </Listbox.Button>

                  <Listbox.Options className="absolute mt-1 max-h-60 w-full overflow-auto rounded bg-white shadow-lg focus:outline-none z-10">
                    {adultsOptions.map((option) => (
                      <Listbox.Option
                        key={option.value}
                        value={option}
                        className={({ active }) =>
                          `cursor-pointer select-none px-3 py-2 text-sm ${
                            active
                              ? "bg-[#AB8A62] text-white"
                              : "text-gray-800"
                          }`
                        }
                      >
                        {option.label}
                      </Listbox.Option>
                    ))}
                  </Listbox.Options>
                </div>
              </Listbox>
            </div>

            {/* Children Dropdown */}
            <div className="w-full sm:w-[48%] lg:w-[16%]">
              <Listbox value={selectedChild} onChange={setSelectedChild}>
                <div className="relative">
                  <Listbox.Button className="relative w-full cursor-pointer rounded bg-[#f2f2f2] py-2 pl-3 pr-10 text-left text-sm text-black hover:bg-[#e6d6bc] transition">
                    {selectedChild.label}
                    <ChevronUpDownIcon className="absolute right-2 top-2.5 h-5 w-5 text-gray-500" />
                  </Listbox.Button>

                  <Listbox.Options className="absolute mt-1 max-h-60 w-full overflow-auto rounded bg-white shadow-lg focus:outline-none z-10">
                    {childrenOptions.map((option) => (
                      <Listbox.Option
                        key={option.value}
                        value={option}
                        className={({ active }) =>
                          `cursor-pointer select-none px-3 py-2 text-sm ${
                            active
                              ? "bg-[#AB8A62] text-white"
                              : "text-gray-800"
                          }`
                        }
                      >
                        {option.label}
                      </Listbox.Option>
                    ))}
                  </Listbox.Options>
                </div>
              </Listbox>
            </div>

            {/* Room Dropdown (Moved after Children) */}
            <div className="w-full sm:w-[48%] lg:w-[16%]">
              <Listbox value={selectedRoom} onChange={setSelectedRoom}>
                <div className="relative">
                  <Listbox.Button className="relative w-full cursor-pointer rounded bg-[#f2f2f2] py-2 pl-3 pr-10 text-left text-sm text-black hover:bg-[#e6d6bc] transition">
                    {selectedRoom.label}
                    <ChevronUpDownIcon className="absolute right-2 top-2.5 h-5 w-5 text-gray-500" />
                  </Listbox.Button>

                  <Listbox.Options className="absolute mt-1 max-h-60 w-full overflow-auto rounded bg-white shadow-lg focus:outline-none z-10">
                    {roomOptions.map((option) => (
                      <Listbox.Option
                        key={option.value}
                        value={option}
                        className={({ active }) =>
                          `cursor-pointer select-none px-3 py-2 text-sm ${
                            active
                              ? "bg-[#AB8A62] text-white"
                              : "text-gray-800"
                          }`
                        }
                      >
                        {option.label}
                      </Listbox.Option>
                    ))}
                  </Listbox.Options>
                </div>
              </Listbox>
            </div>

            {/* Action Button */}
            <div className="w-full sm:w-[48%] lg:w-[16%]">
              <button
                type="submit"
                className="w-full bg-[#AB8A62] text-white font-condensed uppercase tracking-widest py-3 px-6 hover:bg-black/90 hover:opacity-95 transition"
              >
                Check In
              </button>
            </div>
          </div>
        </form>
      </Container>
    </div>
  );
};

export default SearchRoom;



