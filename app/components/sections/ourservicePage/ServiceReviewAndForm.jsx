"use client"
import React from 'react'
import Container from '../../common/Container'
import Heading from '../../common/Heading';
import { HiOutlinePhoneArrowDownLeft } from "react-icons/hi2";
import Flex from '../../common/Flex';
import Star from '../../common/Star';
import SmollTitle from '../../common/SmollTitle';
//import BookingForm from "../forms/BookingForm";
import dynamic from "next/dynamic";

const BookingForm = dynamic(() => import("../../forms/BookingForm"), {
  ssr: false,
});

const ServiceReviewAndForm = ({ showBookingForm = false }) => {
  return (
    <>
    <div className="bg-[url('/images/ServiceReviewAndForm.png')] py-40 bg-cover bg-no-repeat bg-center ">
        <Container>
          <Flex className={'relative lg:flex-row flex-col'}>
            <div className="lg:w-[50%] px-3">
              <Star/>
            <Heading className={'text-2xl text-white font-gilda py-5 pb-30 lg:pb-0 lg:w-[495px]'} text={'Each of our guest rooms feature a private bath, wi-fi, cable television and include full breakfast.'} as={'h3'}/>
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
        <div className="">
          
         <div className=" py-7 px-5 lg:w-[400px] absolute -bottom-0  right-100">
          
          {showBookingForm && (
            <div className="absolute lg:right-[-420px] lg:top-[-130px] bg-[#f6f2ed] shadow-lg w-full max-w-[400px] p-6">
              <SmollTitle className="text-secondary" smollText="ROOMS & SUITES" />
              <Heading
                className="text-2xl lg:text-3xl pb-3 text-textDark font-gilda"
                text="Hotel Booking Form"
                as="h4"
              />
              <BookingForm />
            </div>
          )}
          {/* <form action="">
            <input className='w-full mb-3 py-3 px-5 bg-white focus:outline-0 placeholder:text-base placeholder:text-textDark placeholder:font-condensed' type="text" placeholder='Check in' />
            <input className='w-full mb-3 py-3 px-5 bg-white focus:outline-0 placeholder:text-base placeholder:text-textDark placeholder:font-condensed' type="text" placeholder='Check out' />
            <div className="flex items-center justify-between">
              <input className='w-[130px] lg:w-[165px] py-3 px-5 bg-white focus:outline-0 placeholder:text-base placeholder:text-textDark placeholder:font-condensed' type="text" placeholder='Adults' />
            <input className='w-[130px] lg:w-[165px] py-3 px-5 bg-white focus:outline-0 placeholder:text-base placeholder:text-textDark placeholder:font-condensed' type="text" placeholder='Children' />
            </div>
            <Button className={'w-full py-2 bg-primary mt-6 tracking-widest'} btnText={"CHECK AVALLITY"}/>
          </form> */}
        </div>
        </div>
          </Flex>
        </Container>
    </div>
    </>
  )
}

export default ServiceReviewAndForm


