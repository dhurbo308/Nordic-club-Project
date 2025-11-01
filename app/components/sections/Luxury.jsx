import React from 'react'
import Container from '../common/Container'
import Flex from '../common/Flex'
import Heading from '../common/Heading';
import Peragrap from '../common/Peragrap';
import Link from 'next/link';
import Image from 'next/image';
import luxuryOne from '@/public/images/luxuryOne.png'
import luxuryTwo from '@/public/images/luxuryTwo.png'
import Star from '../common/Star';
import SmollTitle from '../common/SmollTitle';
import Title from '../common/Title';
import { luxuryBgColor } from '@/app/constants/colors';

const Luxury = () => {
  return (
    <>
    <div style={{ backgroundColor: luxuryBgColor }} className="lg:py-50 py-15 px-3">
        <Container>
            <Flex className={'md:flex-row sm:flex-row lg:flex-row flex-col'}>
                <div className="lg:w-[50%]">
                    <Star/>
                    <SmollTitle className={'text-secondary py-3'} smollText={'The Cappa Luxury Hotel'}/>
                    <Title className={'text-textDark'} titleText={'Enjoy a Luxury Experience'}/>
                    <Peragrap className={'text-secondary py-5'} peraText={"Welcome to the best five-star deluxe hotel in New York. Hotel elementum sesue the aucan vestibulum aliquam justo in sapien rutrum volutpat. Donec in quis the pellentesque velit. Donec id velit ac arcu posuere blane."}/>
                    <Peragrap className={'text-secondary'} peraText={"Hotel ut nisl quam nestibulum ac quam nec odio elementum sceisue the aucan ligula. Orci varius natoque penatibus et magnis dis parturient monte nascete ridiculus mus nellentesque habitant morbine."}/>
                </div>
                <div className="w-full lg:w-[45%] relative pt-20 ">
                    <Link href={'#'}><Image  className='w-[140px] lg:w-[49%] flex justify-center lg:justify-start hover:scale-105 transition-transform duration-500' src={luxuryOne} alt='luxuryOne.png'/></Link>
                    <Link href={'#'}><Image className='w-[140px] lg:w-[49%] absolute lg:-top-25 top-10  right-0 hover:scale-105 transition-transform duration-500' src={luxuryTwo} alt='luxuryTwo.png'/></Link>
                </div>
            </Flex>
        </Container>
    </div>
    </>
  )
}

export default Luxury

