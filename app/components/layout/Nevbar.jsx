"use client";

import React, { useState } from 'react'
import Container from '../common/Container'
import Flex from '../common/Flex'
import Link from 'next/link'
import Image from 'next/image'
import logo from '@/public/images/logo.png'
import { MdOutlineMenu } from "react-icons/md";
import { MdOutlineClear } from "react-icons/md";


const Nevbar = () => {

    const [mobileMenu, setMobileMenu]= useState(false)

    const handleMobileBtn = ()=>{
        setMobileMenu(!mobileMenu)
    }
  return (
    <div className="lg:py-15 fixed top-0 left-0 w-[100%] z-50 lg:px-3">
        <Container>
            <div className="hidden lg:block">
                <Flex>
                <div className="">
                   <Image src={logo} alt='logo.png'/> 
                </div>
                <div className="">
                    <ul className='flex items-center gap-x-7'>
                        {[
                            {name:'HOME', path:'/'},
                            {name:'PAGES', path:'/pages'},
                            {name:'ROOMS & SUITES', path:'/roomes'},
                            {name:'RESTURENT', path:'/restaurant'},
                            {name:'SPA', path:'/spa'},
                            {name:'NEWS', path:'/'},
                            {name:'ABOUT', path:'/'},
                            {name:'CONTACT', path:'/'},
                        ].map((item, index)=>(
                            <li key={index} className='text-base text-white font-condensed hover:text-primary'><Link href={item.path}>{item.name}</Link></li>
                        ))}
                    </ul>
                </div>
            </Flex>
            </div>

            {/* Mobile Part Start  */}

             <div className="lg:hidden p-3">
                 <Flex>
                <div className="">
                   <Image className='size-10' src={logo} alt='logo.png'/> 
                </div>
                <div className="">
                    {!mobileMenu ? <MdOutlineMenu className='text-white size-6 cursor-pointer' onClick={handleMobileBtn}/> : <MdOutlineClear className='text-white size-6 cursor-pointer' onClick={handleMobileBtn}/>}  
                </div>
            </Flex>

                   {mobileMenu && ( <div className="bg-black w-full p-5 rounded">
                    <ul className=''>
                        {[
                            {name:'HOME', path:'/'},
                            {name:'PAGES', path:'/pages'},
                            {name:'ROOMS & SUITES', path:'/roomes'},
                            {name:'RESTURENT', path:'/restaurant'},
                            {name:'SPA', path:'/spa'},
                            {name:'NEWS', path:'/'},
                            {name:'ABOUT', path:'/'},
                            {name:'CONTACT', path:'/'},
                        ].map((item, index)=>(
                            <li key={index} className='text-base text-white font-condensed hover:text-primary py-1'><Link href={item.path}>{item.name}</Link></li>
                        ))}
                    </ul>
                </div>
                )}
             </div>
        </Container>
    </div>
  )
}

export default Nevbar