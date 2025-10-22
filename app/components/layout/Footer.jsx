import React from 'react'
import Container from '../common/Container'
import Flex from '../common/Flex'
import Heading from '../common/Heading'
import Peragrap from '../common/Peragrap'
import Link from 'next/link'
import { HiOutlinePhoneArrowDownLeft } from "react-icons/hi2";

const Footer = () => {
  return (
    <div className="bg-black py-20 px-5 lg:px-3">
      <Container>
        <div className='flex lg:flex-row flex-col justify-between'>
          <div className="lg:w-[40%]">
          <Heading className={'text-2xl text-white font-gilda pb-5'} text={'About Hotel'} as={'h3'}/>
          <Peragrap className={'text-white'} peraText={'Welcome to the best five-star deluxe hotel in New York. Hotel elementum sesue the aucan vestibulum aliquam justo in sapien rutrum volutpat.'}/>
          </div>
          <div className="lg:w-[28%]">
          <Heading className={'text-2xl text-white font-gilda pb-5'} text={'About Hotel'} as={'h3'}/>
          <ul>
            {[
              {name:'Home', path: '/'},
              {name:'Room & Suites', path: '/'},
              {name:'Restaurant', path: '/'},
              {name:'About Hotel ', path: '/'},
              {name:'Contact ', path: '/'},
            ].map((item, index)=>(
              <li key={index} className='text-[15px] text-white font-barlow py-2'><Link href={item.path}>{item.name}</Link></li>
            ))}
          </ul>
          </div>
          <div className="lg:w-[28%]">
            <Heading className={'text-2xl text-white font-gilda pb-5'} text={'Contact'} as={'h3'}/>
            <div className="flex items-center">
              <div className="">
                <HiOutlinePhoneArrowDownLeft className='size-12 text-white'/>
              </div>
              <div className="">
                <Heading className={'text-[15px] text-white font-barlow'} text={'Reservation'} as={'h6'}/>
                <Heading className={'text-[27px] text-white font-barlow'} text={'855 1010 555'} as={'h4'}/>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  )
}

export default Footer