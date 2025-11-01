import React from 'react'
import Container from '../common/Container'
import Flex from '../common/Flex'
import Image from 'next/image'
import roomOne from '@/public/images/roomOne.png'
import roomTwo from '@/public/images/roomTwo.png'
import roomThree from '@/public/images/roomThree.png'
import roomFour from '@/public/images/roomFour.png'
import roomFive from '@/public/images/roomFive.png'
import Heading from '../common/Heading'
import SmollTitle from '../common/SmollTitle'
import Title from '../common/Title'


const Room = () => {
    const image=[roomOne, roomTwo, roomThree]
    const imageTwo=[roomFour, roomFive]

    const title = ['Double Room', 'Junior Suite', 'Family Room']
    const titleTwo = ['Superior Room ', 'Junior Suite']
  return (
    <>
    <div className="bg-accent py-10 lg:py-20 px-3">
        <Container>
            <div className="">
                <SmollTitle className={'text-primary'} smollText={'The Cappa Luxury Hotel'}/>
                <Title className={'py-2 text-textDark'} titleText={'Room & Suites'}/>
            </div>
            <Flex className={'md:flex-row md:gap-2 lg:flex-row flex-col'}>
                {image.map((item, index)=>(
                    <div className="w-full lg:w-[32%] relative lg:mt-0 mt-3" key={index}>
                    <Image className='w-full hover:scale-105 transition-transform duration-500' src={item} alt={title[index]}/>
                    <Heading className='text-xs lg:text-[27px] text-white font-gilda absolute lg:bottom-10 lg:left-1/2 bottom-5 left-3 lg:-translate-x-1/2' text={title[index]} as={'h3'}/>
                </div>
                ))} 
                
            </Flex>
            <Flex className={'md:flex-row md:gap-2 lg:flex-row flex-col pt-6 '}>
                {imageTwo.map((item, index)=>(
                    <div className="w-full lg:w-[49%] relative lg:mt-0 mt-3" key={index}>
                    <Image className='w-full hover:scale-105 transition-transform duration-500' src={item} alt={titleTwo[index]}/>
                    <Heading className='text-xs lg:text-[27px] text-white font-gilda absolute lg:bottom-10 lg:left-1/2 bottom-5 left-3 lg:-translate-x-1/2' text={titleTwo[index]} as={'h3'}/>
                </div>
                ))} 
            </Flex>
        </Container>
    </div>
    </>
  )
}

export default Room