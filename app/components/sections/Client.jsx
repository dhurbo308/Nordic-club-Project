import React from 'react'
import Container from '../common/Container'
import Heading from '../common/Heading'
import Peragrap from '../common/Peragrap'
import Image from 'next/image'
import jumes from '@/public/images/jumes.png'
import { IoIosStar } from "react-icons/io";
import SmollTitle from '../common/SmollTitle'
import Title from '../common/Title'

const Client = () => {
  return (
    <>
    <div className="bg-[url('/images/client.png')] pt-40 pb-20">
        <Container>
            <div className="lg:w-[699px] m-auto px-3 lg:px-0">
                <SmollTitle className={'text-white'} smollText={'Testimonials'}/>
                <Title className={'text-white'} titleText={"What Client's Say?"}/>
                <Peragrap className={'text-white py-5'} peraText={'Hotel dapibus asue metus the nec feusiate eraten miss hendreri net ve ante the lemon sanleo nectan feugiat erat hendrerit necuis ve ante otel inilla duiman at finibus viverra neca the sene on satien the miss drana inc fermen norttito sit space, mus nellentesque habitan.'}/>
                <div className="flex items-end gap-x-15">
                    <div className="flex gap-x-2 items-center">
                        <div className="">
                            <Image src={jumes}/>
                        </div>
                        <div className="">
                            <div className="flex items-center justify-center text-yellow-500 gap-x-1">
                                <IoIosStar className='size-3'/>
                                <IoIosStar className='size-3'/>
                                <IoIosStar className='size-3'/>
                                <IoIosStar className='size-3'/>
                                <IoIosStar className='size-3'/>
                            </div>
                            <Heading className={'text-base text-white font-condensed'} text={'James bond'} as={'h5'}/>
                            <Heading className={'text-[10px] text-white font-barlow'} text={'Guest review '} as={'h6'}/>
                        </div>
                    </div>
                    <div className="flex items-center gap-x-2">
                        <div className="w-3.5 h-3.5 rounded-full border-2 border-yellow-500 hover:bg-yellow-500"></div>
                        <div className="w-3.5 h-3.5 rounded-full border-2 border-yellow-500 hover:bg-yellow-500"></div>
                        <div className="w-3.5 h-3.5 rounded-full border-2 border-yellow-500 hover:bg-yellow-500"></div>
                    </div>
                </div>
            </div>
        </Container>
    </div>
    </>
  )
}

export default Client