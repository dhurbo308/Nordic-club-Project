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

//2
"use client";

import React, { useState } from "react";
import Container from "../common/Container";
import Flex from "../common/Flex";
import Link from "next/link";
import Image from "next/image";
import logo from "@/public/images/logo.png";
import NCCDLogo from "@/public/images/NCCDLogo.png"
import { MdOutlineMenu, MdOutlineClear } from "react-icons/md";

const Nevbar = () => {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null); // <-- no TypeScript here

  const handleMobileBtn = () => setMobileMenu(!mobileMenu);

  const menuItems = [
    { name: "HOME", path: "/" },

    {
      name: "PAGES",
      dropdown: [
        // { name: "About Us", path: "/about" },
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
        // { name: "Room 3", path: "/roomes/deluxe" },
      ],
    },

    {
      name: "NEWS",
      dropdown: [
        { name: "Latest News", path: "/news/latestnews" },
        // { name: "Events", path: "/news/events" },
        // { name: "Announcements", path: "/news/announcements" },
      ],
    },

    { name: "RESTURENT", path: "/restaurant" },
    { name: "SPA", path: "/spa" },
    { name: "ABOUT", path: "/" },
    { name: "CONTACT", path: "/contact" },
  ];

  return (
    <div className="lg:py-15 fixed top-0 left-0 w-full z-50 lg:px-3">
      <Container>
        {/* Desktop */}
        <div className="hidden lg:block">
          <Flex>
            <div>
              <Image className="h-[58] w-[81]" src={NCCDLogo} alt="logo.png" />
            </div>

            <ul className="flex items-center gap-x-7">
              {menuItems.map((item, index) =>
                item.dropdown ? (
                  <li key={index} className="relative group">
                    <span className="text-base text-white font-condensed cursor-pointer hover:text-primary">
                      {item.name}
                    </span>

                    {/* Desktop Dropdown */}
                    <ul className="absolute hidden group-hover:block top-full left-0 bg-black rounded shadow-md p-3 min-w-[10rem]">
                      {item.dropdown.map((sub, i) => (
                        <li key={i}>
                          <Link href={sub.path} className="block text-white py-1 hover:text-primary">
                            {sub.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </li>
                ) : (
                  <li key={index}>
                    <Link href={item.path} className="text-base text-white font-condensed hover:text-primary">
                      {item.name}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </Flex>
        </div>

        {/* Mobile */}
        <div className="lg:hidden p-3">
          <Flex>
            <div>
              <Image className="size-10" src={NCCDLogo} alt="logo.png" />
            </div>

            {!mobileMenu ? (
              <MdOutlineMenu className="text-white size-6 cursor-pointer" onClick={handleMobileBtn} />
            ) : (
              <MdOutlineClear className="text-white size-6 cursor-pointer" onClick={handleMobileBtn} />
            )}
          </Flex>

          {mobileMenu && (
            <div className="bg-black w-full p-5 rounded">
              <ul>
                {menuItems.map((item, index) =>
                  item.dropdown ? (
                    <li key={index}>
                      <div
                        className="text-white py-2 cursor-pointer font-condensed"
                        onClick={() => setOpenDropdown(openDropdown === item.name ? null : item.name)}
                      >
                        {item.name}
                      </div>

                      {openDropdown === item.name && (
                        <ul className="pl-3">
                          {item.dropdown.map((sub, i) => (
                            <li key={i}>
                              <Link href={sub.path} className="block text-sm text-white py-1 hover:text-primary">
                                {sub.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  ) : (
                    <li key={index} className="py-2">
                      <Link href={item.path} className="text-base text-white font-condensed hover:text-primary">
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

