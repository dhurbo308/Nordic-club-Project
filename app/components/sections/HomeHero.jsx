import React from 'react'
import Container from '../common/Container'
import { IoIosStar } from "react-icons/io";
import Heading from '../common/Heading';
import Button from '../common/Button';
import Flex from '../common/Flex';
import Image from 'next/image';
import calender from '@/public/images/calender.png'
import { BsChevronDown } from "react-icons/bs";
import Star from '../common/Star';
import SmollTitle from '../common/SmollTitle';

const HomeHero = () => {
  return (
  <div className="w-full lg:pt-30 pb-10 bg-[url('/images/HomeHero.png')] bg-cover bg-center bg-no-repeat overflow-x-hidden">
    <Container>
      <div className="lg:w-[800px] m-auto text-center py-20 lg:py-30">
        <Star className={'justify-center'}/>
        <SmollTitle className={'text-white py-5'} smollText={'Luxury hotelbest resort'}/>
        <Heading className={'text-2xl lg:text-[55px] text-white font-gilda tracking-widest lg:tracking-letter uppercase'} text={'THE PERFECT BASE FOR YOU'} as={'h1'}/>
      </div>
      <Button className={'px-8 py-2 border-1 border-white hover:bg-primary m-auto block'} btnText={'ROOMS & SUITES'}/>
      <div className="pt-20">
        <Flex className={'flex-wrap gap-y-3'}>
          <div className="bg-white w-[32%] lg:w-[20%] p-4 hover:bg-primary group">
            <Flex>
              <Heading className={'text-base text-black font-condensed group-hover:text-white'} text={'Check in'} as={'h5'}/>
            <Image src={calender} alt='calender.png'/>
            </Flex>
          </div>
          <div className="bg-white w-[36%] lg:w-[20%] p-4 hover:bg-primary group">
            <Flex>
              <Heading className={'text-base text-black font-condensed group-hover:text-white'} text={'Check out'} as={'h5'}/>
            <Image src={calender} alt='calender.png'/>
            </Flex>
          </div>
          <div className="bg-white w-[28%] lg:w-[20%] p-4 flex items-center justify-end gap-x-2 lg:gap-x-12 hover:bg-primary group">
            <Heading className={' text-base text-black font-condensed group-hover:text-white'} text={'1Adult'} as={'h5'}/>
            <BsChevronDown className='lg:size-5 group-hover:text-white'/>
          </div>
          <div className="bg-white w-[32%] lg:w-[20%] p-4 flex items-center justify-evenly hover:bg-primary group ">
            <Heading className={'text-base text-black font-condensed group-hover:text-white'} text={'Children'} as={'h5'}/>
            <BsChevronDown className='lg:size-5 group-hover:text-white'/>
          </div>
          <div className="bg-white w-[32%] lg:w-[19%] p-4 text-center hover:bg-primary group">
            <Heading className={'text-base text-black font-condensed group-hover:text-white'} text={'Check in'} as={'h5'}/>
          </div>
        </Flex>
      </div>
    </Container>
  </div>

  )
}

export default HomeHero