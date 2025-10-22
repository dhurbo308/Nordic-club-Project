import React from 'react'
import Container from '../common/Container'
import Flex from '../common/Flex'
import Image from 'next/image'
import serviceOne from '@/public/images/serviceOne.png'
import serviceTwo from '@/public/images/serviceTwo.png'
import serviceThree from '@/public/images/serviceThree.png'
import serviceFour from '@/public/images/serviceFour.png'
import Heading from '../common/Heading'
import Peragrap from '../common/Peragrap'
import Button from '../common/Button'
import SmollTitle from '../common/SmollTitle'


const Service = () => {
  return (
    <>
    <div className="py-15">
        <Container>
            <div className="">
            <Flex className={'lg:flex-row flex-col'}>
                <div className="lg:w-[50%] w-full">
                    <Image className='w-full h-[343px]' src={serviceOne} alt='serviceOne.png'/>
                </div>
                <div className="lg:w-[50%] px-5 py-15 bg-accent">
                    <SmollTitle className={'text-secondary'} smollText={'Our Services'}/>
                    <Heading className={'text-3xl text-textDark font-gilda py-5'} text={'The Restaurant'} as={'h4'}/>
                    <Peragrap className={'text-secondary pb-5'} peraText={'Restaurant inilla duiman at elit finibus viverra nec a lacus themo the nesudea seneoice misuscipit non sagie the fermen ziverra tristiue duru the ivite dianne onen nivami acsestion augue artine.'}/>
                    <Button className={'bg-primary px-6 py-2'} btnText={'LEARNMORE'}/>
                </div>
            </Flex>
            <Flex className={'lg:flex-row-reverse  flex-col pt-5'}>
                <div className="lg:w-[50%] w-full">
                    <Image className='w-full h-[343px]' src={serviceTwo} alt='serviceTwo.png'/>
                </div>
                <div className="lg:w-[50%] px-5 py-18 bg-accent">
                    <Heading className={'text-3xl text-textDark font-gilda py-5'} text={'Spa Center'} as={'h4'}/>
                    <Peragrap className={'text-secondary pb-5'} peraText={'Restaurant inilla duiman at elit finibus viverra nec a lacus themo the nesudea seneoice misuscipit non sagie the fermen ziverra tristiue duru the ivite dianne onen nivami acsestion augue artine.'}/>
                    <Button className={'bg-primary px-6 py-2'} btnText={'LEARNMORE'}/>
                </div>
            </Flex>
            <Flex className={'lg:flex-row flex-col pt-5'}>
                <div className="lg:w-[50%] w-full">
                    <Image className='w-full h-[343px]' src={serviceThree} alt='serviceThree.png'/>
                </div>
                <div className="lg:w-[50%] w-full px-5 py-18 bg-accent">
                    <Heading className={'text-3xl text-textDark font-gilda py-5'} text={'Fitness Center'} as={'h4'}/>
                    <Peragrap className={'text-secondary pb-5'} peraText={'Restaurant inilla duiman at elit finibus viverra nec a lacus themo the nesudea seneoice misuscipit non sagie the fermen ziverra tristiue duru the ivite dianne onen nivami acsestion augue artine.'}/>
                    <Button className={'bg-primary px-6 py-2'} btnText={'LEARNMORE'}/>
                </div>
            </Flex>
            <Flex className={'flex-col lg:flex-row-reverse pt-5'}>
                <div className="lg:w-[50%] w-full">
                    <Image className='w-full h-[343px]' src={serviceFour} alt='serviceFour.png'/>
                </div>
                <div className="lg:w-[50%] px-5 py-18 bg-accent">
                    <Heading className={'text-3xl text-textDark font-gilda py-5'} text={'The Health Club & Pool'} as={'h4'}/>
                    <Peragrap className={'text-secondary pb-5'} peraText={'Restaurant inilla duiman at elit finibus viverra nec a lacus themo the nesudea seneoice misuscipit non sagie the fermen ziverra tristiue duru the ivite dianne onen nivami acsestion augue artine.'}/>
                    <Button className={'bg-primary px-6 py-2'} btnText={'LEARNMORE'}/>
                </div>
            </Flex>
            </div>
        </Container>
    </div>
    </>
  )
}

export default Service