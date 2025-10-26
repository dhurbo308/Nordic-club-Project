import React from 'react'
import Container from '../common/Container'
import Image from 'next/image'
import pattnerOne from '@/public/images/pattnerOne.png'
import pattnerTow from '@/public/images/pattnerTwo.png'
import PattnerThree from '@/public/images/pattnerThree.png'
import PattnerFour from '@/public/images/pattnerFour.png'
import { PartnerBgColor } from '@/app/constants/colors'


const Pattner = () => {
  return (
    <>
    <div style={{ backgroundColor: PartnerBgColor}} className="lg:py-10 pt-20 ">
        <Container>
            <div className='flex items-center gap-x-10'>
                {[pattnerOne, pattnerTow, PattnerThree, PattnerFour].map((item, index)=>(
                    <div className="" key={index}>
                        <Image src={item}/>
                    </div>
                ))}
            </div>
        </Container>
    </div>
    </>
  )
}

export default Pattner