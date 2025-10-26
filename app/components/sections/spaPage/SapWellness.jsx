import React from 'react'
import Container from '../../common/Container'
import Star from '../../common/Star'
import SmollTitle from '../../common/SmollTitle'
import Title from '../../common/Title'
import Peragrap from '../../common/Peragrap'
import { HiOutlinePhoneArrowDownLeft } from "react-icons/hi2";
import Heading from '../../common/Heading'
import { SpaWellnessBgColor } from '@/app/constants/colors'

const SapWellness = () => {
  return (
    <>
    <div style={{ backgroundColor: SpaWellnessBgColor }} className="pt-20 px-3">
        <Container>
            <div className="">
                <Star/>
                <SmollTitle className={'text-secondary py-4'} smollText={'So Many Ways to Unwind'}/>
                <Title className={'text-textDark'} titleText={'Spa & Wellness'}/>
                <Peragrap className={'text-secondary py-5'} peraText={'Interdum et malesuada fames ac ante ipsum primis in faucibus. Praesent volutpat nibh ac sodales sodales. Nunc tincidunt erat sed nisi faucibus, eget sagittis libero imperdiet. Nunc risus magna, imperdiet gravida ultricies in, aliquam a tortor. Vestibulum tristique posuere magna, quis elementum neque luctus non. Aenean sed arcu efficitur, commodo justo ut, accumsan massa. Vivamus ac risus in felis imperdiet mollis id sit amet odio. Vestibulum dignissim finibus diam a commodo. Nulla quis miss dururana egestas semper. In sit amet nunc sed felis lacinia tempus sed quis ipsum.'}/>
                <div className="flex items-center py-5">
                    <div className="">
                    <HiOutlinePhoneArrowDownLeft className='size-12 text-primary'/>
                    </div>
                    <div className="">
                    <Heading className={'text-[15px] text-primary font-barlow'} text={'Reservation'} as={'h6'}/>
                    <Heading className={'text-[27px] text-primary font-barlow'} text={'855 1010 555'} as={'h4'}/>
                    </div>
                </div>
            </div>
        </Container>
    </div>
    </>
  )
}

export default SapWellness