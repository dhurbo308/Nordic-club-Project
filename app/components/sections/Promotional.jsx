import React from 'react'
import Container from '../common/Container'
import Heading from '../common/Heading';
import Polygon from '@/public/images/icon/Polygon';
import Flex from '../common/Flex';
import Vector from '@/public/images/icon/Vector';
import Peragrap from '../common/Peragrap';
import Location from '@/public/images/icon/Location';
import Bash from '@/public/images/icon/Bash';
import Bati from '@/public/images/icon/Bati';
import Wifi from '@/public/images/icon/Wifi';
import Star from '../common/Star';
import SmollTitle from '../common/SmollTitle';
import Title from '../common/Title';
import { PromotionalServiceBgColor } from '@/app/constants/colors';

const Promotional = () => {
  return (
    <>
    <div className="bg-[url('/images/promotional.png')] py-[50px] bg-cover bg-no-repeat bg-center">
        <Container>
            <div className="text-center">
                <Star className={'justify-center'}/>
                <SmollTitle className={'text-white pt-5'} smollText={'The cappa luxury hotel'}/>
                <Title className={'text-white'} titleText={'Promotional Video'}/>
                <div className="flex justify-center py-15">
                    <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center">
                        <Polygon/>
                    </div>
                </div>
            </div>
        </Container>
    </div>

    <div style={{ backgroundColor: PromotionalServiceBgColor }} className="relative">
        <Container>
            <div className="lg:w-[1350px] absolute top-0 right-0 bg-black lg:pl-15 lg:pr-32 pb-3">
                <SmollTitle className={'pl-3 lg:pl-0 py-16 text-primary'} smollText={'Our Services'}/>
                <Flex className={'lg:flex-row flex-col gap-y-4'}>
                    <div className="lg:w-[31%] bg-white px-3 py-5">
                        <Vector/>
                        <Heading className={'text-2xl text-textDark font-gilda pt-2'} text={'Pick Up & Drop'} as={'h4'}/>
                        <Peragrap className={'text-secondary pt-3'} peraText={'We’ll pick up from airport while you comfy on your ride, mus nellentesque habitant.'}/>
                    </div>
                    <div className="lg:w-[31%] bg-white px-3 py-5">
                        <Location/>
                        <Heading className={'text-2xl text-textDark font-gilda'} text={'Parking Space'} as={'h4'}/>
                        <Peragrap className={'text-secondary pt-3'} peraText={'We’ll pick up from airport while you comfy on your ride, mus nellentesque habitant.'}/>
                    </div>
                    <div className="lg:w-[31%] bg-white px-3 py-5">
                        <Bash/>
                        <Heading className={'text-2xl text-textDark font-gilda'} text={'Room Service'} as={'h4'}/>
                        <Peragrap className={'text-secondary pt-3'} peraText={'We’ll pick up from airport while you comfy on your ride, mus nellentesque habitant.'}/>
                    </div>
                    
                </Flex>
            </div>

            <div style={{ backgroundColor: PromotionalServiceBgColor }} className="lg:pt-96 pt-[800px] pb-25">
                <Flex className={'lg:flex-row flex-col gap-y-4'}>
                    <div className="lg:w-[31%] bg-white px-3 py-5 shadow-2xl">
                        <Bati className={'size-20'}/>
                        <Heading className={'text-2xl text-textDark font-gilda '} text={'Swimming Pool'} as={'h4'}/>
                        <Peragrap className={'text-secondary pt-3'} peraText={'We’ll pick up from airport while you comfy on your ride, mus nellentesque habitant.'}/>
                    </div>
                    <div className="lg:w-[31%] bg-white px-3 py-5 shadow-2xl">
                        <Wifi className={'size-18'}/>
                        <Heading className={'text-2xl text-textDark font-gilda pt-4'} text={'Fibre Internet'} as={'h4'}/>
                        <Peragrap className={'text-secondary pt-3'} peraText={'We’ll pick up from airport while you comfy on your ride, mus nellentesque habitant.'}/>
                    </div>
                    <div className="lg:w-[31%] bg-white px-3 py-5 shadow-2xl">   
                        <Heading className={'text-2xl text-textDark font-gilda pt-23'} text={'Breakfast'} as={'h4'}/>
                        <Peragrap className={'text-secondary pt-3'} peraText={'We’ll pick up from airport while you comfy on your ride, mus nellentesque habitant.'}/>
                    </div>
                    
                </Flex>
            </div>
        </Container>
    </div>
    </>
  )
}

export default Promotional