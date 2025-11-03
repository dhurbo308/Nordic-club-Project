// "use client";

// import React, { useState } from 'react'
// import Container from '../common/Container'
// import Flex from '../common/Flex'
// import Link from 'next/link'
// import Image from 'next/image'
// import logo from '@/public/images/logo.png'
// import { MdOutlineMenu } from "react-icons/md";
// import { MdOutlineClear } from "react-icons/md";


// const Nevbar = () => {

//     const [mobileMenu, setMobileMenu]= useState(false)

//     const handleMobileBtn = ()=>{
//         setMobileMenu(!mobileMenu)
//     }
//   return (
//     <div className="lg:py-15 fixed top-0 left-0 w-[100%] z-50 lg:px-3">
//         <Container>
//             <div className="hidden lg:block">
//                 <Flex>
//                 <div className="">
//                    <Image src={logo} alt='logo.png'/> 
//                 </div>
//                 <div className="">
//                     <ul className='flex items-center gap-x-7'>
//                         {[
//                             {name:'HOME', path:'/'},
//                             {name:'PAGES', path:'/pages'},
//                             {name:'ROOMS & SUITES', path:'/roomes'},
//                             {name:'RESTURENT', path:'/restaurant'},
//                             {name:'SPA', path:'/spa'},
//                             {name:'NEWS', path:'/news'},
//                             {name:'ABOUT', path:'/'},
//                             {name:'CONTACT', path:'/'},
//                         ].map((item, index)=>(
//                             <li key={index} className='text-base text-white font-condensed hover:text-primary'><Link href={item.path}>{item.name}</Link></li>
//                         ))}
//                     </ul>
//                 </div>
//             </Flex>
//             </div>

//             {/* Mobile Part Start  */}

//              <div className="lg:hidden p-3">
//                  <Flex>
//                 <div className="">
//                    <Image className='size-10' src={logo} alt='logo.png'/> 
//                 </div>
//                 <div className="">
//                     {!mobileMenu ? <MdOutlineMenu className='text-white size-6 cursor-pointer' onClick={handleMobileBtn}/> : <MdOutlineClear className='text-white size-6 cursor-pointer' onClick={handleMobileBtn}/>}  
//                 </div>
//             </Flex>

//                    {mobileMenu && ( <div className="bg-black w-full p-5 rounded">
//                     <ul className=''>
//                         {[
//                             {name:'HOME', path:'/'},
//                             {name:'PAGES', path:'/pages'},
//                             {name:'ROOMS & SUITES', path:'/roomes'},
//                             {name:'RESTURENT', path:'/restaurant'},
//                             {name:'SPA', path:'/spa'},
//                             {name:'NEWS', path:'/news'},
//                             {name:'ABOUT', path:'/'},
//                             {name:'CONTACT', path:'/'},
//                         ].map((item, index)=>(
//                             <li key={index} className='text-base text-white font-condensed hover:text-primary py-1'><Link href={item.path}>{item.name}</Link></li>
//                         ))}
//                     </ul>
//                 </div>
//                 )}
//              </div>
//         </Container>
//     </div>
//   )
// }

// export default Nevbar

//2 Without animation
// "use client";

// import React, { useState } from "react";
// import Container from "../common/Container";
// import Flex from "../common/Flex";
// import Link from "next/link";
// import Image from "next/image";
// import logo from "@/public/images/logo.png";
// import NCCDLogo from "@/public/images/NCCDLogo.png"
// import { MdOutlineMenu, MdOutlineClear } from "react-icons/md";

// const Nevbar = () => {
//   const [mobileMenu, setMobileMenu] = useState(false);
//   const [openDropdown, setOpenDropdown] = useState(null); // <-- no TypeScript here

//   const handleMobileBtn = () => setMobileMenu(!mobileMenu);

//   const menuItems = [
//     { name: "HOME", path: "/" },

//     {
//       name: "PAGES",
//       dropdown: [
//         // { name: "About Us", path: "/about" },
//         { name: "Contact", path: "/contact" },
//         { name: "Our Services", path: "/pages/ourservice" },
//         { name: "Facilities", path: "/pages/facilities" },
//         { name: "Gallery", path: "/pages/gallery" },
//         { name: "Team", path: "/pages/team" },
//         { name: "Pricing", path: "/pages/pricing" },
//         { name: "Careers", path: "/pages/careers" },
//         { name: "F.A.QS", path: "/pages/askedquestion" },
//       ],
//     },

//     {
//       name: "ROOMS & SUITES",
//       dropdown: [
//         { name: "Room 1", path: "/roomes/room1" },
//         { name: "Room 2", path: "/roomes/room2" },
//         // { name: "Room 3", path: "/roomes/deluxe" },
//       ],
//     },

//     {
//       name: "NEWS",
//       dropdown: [
//         { name: "Latest News", path: "/news/latestnews" },
//         // { name: "Events", path: "/news/events" },
//         // { name: "Announcements", path: "/news/announcements" },
//       ],
//     },

//     { name: "RESTURENT", path: "/restaurant" },
//     { name: "SPA", path: "/spa" },
//     { name: "ABOUT", path: "/" },
//     { name: "CONTACT", path: "/contact" },
//   ];

//   return (
//     <div className="lg:py-15 fixed top-0 left-0 w-full z-50 lg:px-3">
//       <Container>
//         {/* Desktop */}
//         <div className="hidden lg:block">
//           <Flex>
//             <div>
//               <Image className="h-[58] w-[81]" src={NCCDLogo} alt="logo.png" />
//             </div>

//             <ul className="flex items-center gap-x-7">
//               {menuItems.map((item, index) =>
//                 item.dropdown ? (
//                   <li key={index} className="relative group">
//                     <span className="text-base text-white font-condensed cursor-pointer hover:text-primary">
//                       {item.name}
//                     </span>

//                     {/* Desktop Dropdown */}
//                     <ul className="absolute hidden group-hover:block top-full left-0 bg-black rounded shadow-md p-3 min-w-[10rem]">
//                       {item.dropdown.map((sub, i) => (
//                         <li key={i}>
//                           <Link href={sub.path} className="block text-white py-1 hover:text-primary">
//                             {sub.name}
//                           </Link>
//                         </li>
//                       ))}
//                     </ul>
//                   </li>
//                 ) : (
//                   <li key={index}>
//                     <Link href={item.path} className="text-base text-white font-condensed hover:text-primary">
//                       {item.name}
//                     </Link>
//                   </li>
//                 )
//               )}
//             </ul>
//           </Flex>
//         </div>

//         {/* Mobile */}
//         <div className="lg:hidden p-3">
//           <Flex>
//             <div>
//               <Image className="size-10" src={NCCDLogo} alt="logo.png" />
//             </div>

//             {!mobileMenu ? (
//               <MdOutlineMenu className="text-white size-6 cursor-pointer" onClick={handleMobileBtn} />
//             ) : (
//               <MdOutlineClear className="text-white size-6 cursor-pointer" onClick={handleMobileBtn} />
//             )}
//           </Flex>

//           {mobileMenu && (
//             <div className="bg-black w-full p-5 rounded">
//               <ul>
//                 {menuItems.map((item, index) =>
//                   item.dropdown ? (
//                     <li key={index}>
//                       <div
//                         className="text-white py-2 cursor-pointer font-condensed"
//                         onClick={() => setOpenDropdown(openDropdown === item.name ? null : item.name)}
//                       >
//                         {item.name}
//                       </div>

//                       {openDropdown === item.name && (
//                         <ul className="pl-3">
//                           {item.dropdown.map((sub, i) => (
//                             <li key={i}>
//                               <Link href={sub.path} className="block text-sm text-white py-1 hover:text-primary">
//                                 {sub.name}
//                               </Link>
//                             </li>
//                           ))}
//                         </ul>
//                       )}
//                     </li>
//                   ) : (
//                     <li key={index} className="py-2">
//                       <Link href={item.path} className="text-base text-white font-condensed hover:text-primary">
//                         {item.name}
//                       </Link>
//                     </li>
//                   )
//                 )}
//               </ul>
//             </div>
//           )}
//         </div>
//       </Container>
//     </div>
//   );
// };

// export default Nevbar;

//3 With animation Nevbar
// "use client";

// import React, { useState, useEffect } from "react";
// import Container from "../common/Container";
// import Flex from "../common/Flex";
// import Link from "next/link";
// import Image from "next/image";
// import NCCDLogo from "@/public/images/NCCDLogo.png";
// import { MdOutlineMenu, MdOutlineClear } from "react-icons/md";

// const Nevbar = () => {
//   const [mobileMenu, setMobileMenu] = useState(false);
//   const [openDropdown, setOpenDropdown] = useState(null);
//   const [isScrolled, setIsScrolled] = useState(false);

//   const handleMobileBtn = () => setMobileMenu(!mobileMenu);

//   // 👇 Detect scroll position
//   useEffect(() => {
//     const handleScroll = () => {
//       setIsScrolled(window.scrollY > 50);
//     };
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   const menuItems = [
//     { name: "HOME", path: "/" },
//     {
//       name: "PAGES",
//       dropdown: [
//         { name: "Contact", path: "/contact" },
//         { name: "Our Services", path: "/pages/ourservice" },
//         { name: "Facilities", path: "/pages/facilities" },
//         { name: "Gallery", path: "/pages/gallery" },
//         { name: "Team", path: "/pages/team" },
//         { name: "Pricing", path: "/pages/pricing" },
//         { name: "Careers", path: "/pages/careers" },
//         { name: "F.A.QS", path: "/pages/askedquestion" },
//       ],
//     },
//     {
//       name: "ROOMS & SUITES",
//       dropdown: [
//         { name: "Room 1", path: "/roomes/room1" },
//         { name: "Room 2", path: "/roomes/room2" },
//       ],
//     },
//     {
//       name: "NEWS",
//       dropdown: [{ name: "Latest News", path: "/news/latestnews" }],
//     },
//     { name: "RESTURENT", path: "/restaurant" },
//     { name: "SPA", path: "/spa" },
//     { name: "ABOUT", path: "/about" },
//     { name: "CONTACT", path: "/contact" },
//   ];

//   return (
//     <div
//       className={`fixed top-0 left-0 w-full z-50 lg:px-3 transition-all duration-500 ${
//         isScrolled
//           ? "bg-white shadow-lg backdrop-blur-md py-4"
//           : "bg-transparent py-6"
//       }`}
//     >
//       <Container>
//         {/* Desktop */}
//         <div className="hidden lg:block">
//           <Flex className="justify-between items-center">
//             <div>
//               <Image
//                 className="h-[58px] w-[81px]"
//                 src={NCCDLogo}
//                 alt="logo.png"
//               />
//             </div>

//             <ul className="flex items-center gap-x-7">
//               {menuItems.map((item, index) =>
//                 item.dropdown ? (
//                   <li key={index} className="relative group">
//                     <span
//                       className={`text-base font-condensed cursor-pointer transition-colors duration-300 ${
//                         isScrolled ? "text-black hover:text-primary" : "text-white hover:text-primary"
//                       }`}
//                     >
//                       {item.name}
//                     </span>

//                     {/* Dropdown */}
//                     <ul
//                       className={`absolute hidden group-hover:block top-full left-0 rounded shadow-md p-3 min-w-[10rem] ${
//                         isScrolled ? "bg-white" : "bg-black"
//                       }`}
//                     >
//                       {item.dropdown.map((sub, i) => (
//                         <li key={i}>
//                           <Link
//                             href={sub.path}
//                             className={`block py-1 transition-colors duration-300 ${
//                               isScrolled
//                                 ? "text-black hover:text-primary"
//                                 : "text-white hover:text-primary"
//                             }`}
//                           >
//                             {sub.name}
//                           </Link>
//                         </li>
//                       ))}
//                     </ul>
//                   </li>
//                 ) : (
//                   <li key={index}>
//                     <Link
//                       href={item.path}
//                       className={`text-base font-condensed transition-colors duration-300 ${
//                         isScrolled ? "text-black hover:text-primary" : "text-white hover:text-primary"
//                       }`}
//                     >
//                       {item.name}
//                     </Link>
//                   </li>
//                 )
//               )}
//             </ul>
//           </Flex>
//         </div>

//         {/* Mobile */}
//         <div className="lg:hidden p-3">
//           <Flex className="justify-between items-center">
//             <div>
//               <Image className="size-10" src={NCCDLogo} alt="logo.png" />
//             </div>

//             {!mobileMenu ? (
//               <MdOutlineMenu
//                 className={`size-6 cursor-pointer transition-colors duration-300 ${
//                   isScrolled ? "text-black" : "text-white"
//                 }`}
//                 onClick={handleMobileBtn}
//               />
//             ) : (
//               <MdOutlineClear
//                 className={`size-6 cursor-pointer transition-colors duration-300 ${
//                   isScrolled ? "text-black" : "text-white"
//                 }`}
//                 onClick={handleMobileBtn}
//               />
//             )}
//           </Flex>

//           {mobileMenu && (
//             <div
//               className={`w-full p-5 rounded mt-3 ${
//                 isScrolled ? "bg-white" : "bg-black"
//               }`}
//             >
//               <ul>
//                 {menuItems.map((item, index) =>
//                   item.dropdown ? (
//                     <li key={index}>
//                       <div
//                         className={`py-2 cursor-pointer font-condensed transition-colors duration-300 ${
//                           isScrolled
//                             ? "text-black hover:text-primary"
//                             : "text-white hover:text-primary"
//                         }`}
//                         onClick={() =>
//                           setOpenDropdown(
//                             openDropdown === item.name ? null : item.name
//                           )
//                         }
//                       >
//                         {item.name}
//                       </div>

//                       {openDropdown === item.name && (
//                         <ul className="pl-3">
//                           {item.dropdown.map((sub, i) => (
//                             <li key={i}>
//                               <Link
//                                 href={sub.path}
//                                 className={`block text-sm py-1 transition-colors duration-300 ${
//                                   isScrolled
//                                     ? "text-black hover:text-primary"
//                                     : "text-white hover:text-primary"
//                                 }`}
//                               >
//                                 {sub.name}
//                               </Link>
//                             </li>
//                           ))}
//                         </ul>
//                       )}
//                     </li>
//                   ) : (
//                     <li key={index} className="py-2">
//                       <Link
//                         href={item.path}
//                         className={`text-base font-condensed transition-colors duration-300 ${
//                           isScrolled
//                             ? "text-black hover:text-primary"
//                             : "text-white hover:text-primary"
//                         }`}
//                       >
//                         {item.name}
//                       </Link>
//                     </li>
//                   )
//                 )}
//               </ul>
//             </div>
//           )}
//         </div>
//       </Container>
//     </div>
//   );
// };

// export default Nevbar;

"use client";

import React, { useState, useEffect } from "react";
import Container from "../common/Container";
import Flex from "../common/Flex";
import Link from "next/link";
import Image from "next/image";
import NCCDLogo from "@/public/images/NCCDLogo.png";
import { MdOutlineMenu, MdOutlineClear } from "react-icons/md";
import { usePathname } from "next/navigation"; //  Import to get current route

const Nevbar = () => {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);

  const pathname = usePathname(); //  Detect current URL path

  const handleMobileBtn = () => setMobileMenu(!mobileMenu);

  // Detect scroll position
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
    { name: "HOME", path: "/" },
    {
      name: "PAGES",
      dropdown: [
        { name: "Contact", path: "/contact" },
        { name: "Our Services", path: "/pages/ourservice" },
        { name: "Facilities", path: "/pages/facilities" },
        { name: "Gallery", path: "/pages/gallery" },
        { name: "Team", path: "/pages/team" },
        { name: "Pricing", path: "/pages/pricing" },
        { name: "Careers", path: "/pages/careers" },
        { name: "F.A.QS", path: "/pages/askedquestion" },
      ],
    },
    {
      name: "ROOMS & SUITES",
      dropdown: [
        { name: "Room 1", path: "/roomes/room1" },
        { name: "Room 2", path: "/roomes/room2" },
      ],
    },
    {
      name: "NEWS",
      dropdown: [
        { name: "News 1", path: "/news/news1" },
        { name: "News 2", path: "/news/news2" }

      ],
    },
    { name: "RESTURENT", path: "/restaurant" },
    { name: "SPA", path: "/spa" },
    { name: "ABOUT", path: "/about" },
    { name: "CONTACT", path: "/contact" },
  ];

  return (
    <div
      className={`fixed top-0 left-0 w-full z-50 lg:px-3 transition-all duration-500 ${
        isScrolled
          ? "bg-white shadow-lg backdrop-blur-md py-4"
          : "bg-transparent py-6"
      }`}
    >
      <Container>
        {/* Desktop Menu */}
        <div className="hidden lg:block">
          <Flex className="justify-between items-center">
            <div>
              <Image
                className="h-[58px] w-[81px]"
                src={NCCDLogo}
                alt="logo.png"
              />
            </div>

            <ul className="flex items-center gap-x-7">
              {menuItems.map((item, index) =>
                item.dropdown ? (
                  <li key={index} className="relative group">
                    <span
                      className={`text-base font-condensed cursor-pointer transition-colors duration-300 ${
                        isScrolled
                          ? "text-black hover:text-primary"
                          : "text-white hover:text-primary"
                      }`}
                    >
                      {item.name}
                    </span>

                    {/* Dropdown */}
                    <ul
                      className={`absolute hidden group-hover:block top-full left-0 rounded shadow-md p-3 min-w-[10rem] ${
                        isScrolled ? "bg-white" : "bg-black"
                      }`}
                    >
                      {item.dropdown.map((sub, i) => {
                        const isActive = pathname === sub.path;
                        return (
                          <li key={i}>
                            <Link
                              href={sub.path}
                              className={`block py-1 transition-colors duration-300 ${
                                isActive
                                  ? "text-primary font-semibold"
                                  : isScrolled
                                  ? "text-black hover:text-primary"
                                  : "text-white hover:text-primary"
                              }`}
                            >
                              {sub.name}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </li>
                ) : (
                  <li key={index}>
                    <Link
                      href={item.path}
                      className={`text-base font-condensed transition-colors duration-300 ${
                        pathname === item.path
                          ? "text-primary"
                          : isScrolled
                          ? "text-black hover:text-primary"
                          : "text-white hover:text-primary"
                      }`}
                    >
                      {item.name}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </Flex>
        </div>

        {/* Mobile Menu */}
        <div className="lg:hidden p-3">
          <Flex className="justify-between items-center">
            <div>
              <Image className="size-10" src={NCCDLogo} alt="logo.png" />
            </div>

            {!mobileMenu ? (
              <MdOutlineMenu
                className={`size-6 cursor-pointer transition-colors duration-300 ${
                  isScrolled ? "text-black" : "text-white"
                }`}
                onClick={handleMobileBtn}
              />
            ) : (
              <MdOutlineClear
                className={`size-6 cursor-pointer transition-colors duration-300 ${
                  isScrolled ? "text-black" : "text-white"
                }`}
                onClick={handleMobileBtn}
              />
            )}
          </Flex>

          {mobileMenu && (
            <div
              className={`w-full p-5 rounded mt-3 ${
                isScrolled ? "bg-white" : "bg-black"
              }`}
            >
              <ul>
                {menuItems.map((item, index) =>
                  item.dropdown ? (
                    <li key={index}>
                      <div
                        className={`py-2 cursor-pointer font-condensed transition-colors duration-300 ${
                          isScrolled
                            ? "text-black hover:text-primary"
                            : "text-white hover:text-primary"
                        }`}
                        onClick={() =>
                          setOpenDropdown(
                            openDropdown === item.name ? null : item.name
                          )
                        }
                      >
                        {item.name}
                      </div>

                      {openDropdown === item.name && (
                        <ul className="pl-3">
                          {item.dropdown.map((sub, i) => {
                            const isActive = pathname === sub.path;
                            return (
                              <li key={i}>
                                <Link
                                  href={sub.path}
                                  className={`block text-sm py-1 transition-colors duration-300 ${
                                    isActive
                                      ? "text-primary"
                                      : isScrolled
                                      ? "text-black hover:text-primary"
                                      : "text-white hover:text-primary"
                                  }`}
                                >
                                  {sub.name}
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </li>
                  ) : (
                    <li key={index} className="py-2">
                      <Link
                        href={item.path}
                        className={`text-base font-condensed transition-colors duration-300 ${
                          pathname === item.path
                            ? "text-primary font-semibold"
                            : isScrolled
                            ? "text-black hover:text-primary"
                            : "text-white hover:text-primary"
                        }`}
                      >
                        {item.name}
                      </Link>
                    </li>
                  )
                )}
              </ul>
            </div>
          )}
        </div>
      </Container>
    </div>
  );
};

export default Nevbar;





