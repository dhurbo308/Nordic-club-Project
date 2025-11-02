import React from 'react'
import Container from '../../common/Container'
import Star from '../../common/Star'
import SmollTitle from '../../common/SmollTitle'
import Title from '../../common/Title'
import Peragrap from '../../common/Peragrap'
import Heading from '../../common/Heading'
import { WiTime9 } from "react-icons/wi";
import { TiTick } from "react-icons/ti";
import { RestaurantAboutBgColor } from '@/app/constants/colors'
import Flex from '../../common/Flex'
import Button from '../../common/Button'
import Link from 'next/link'

const RoomDetails = () => {
  return (
    <>
    <div style={{ backgroundColor: RestaurantAboutBgColor }} className="py-20 px-3">
        <Container>
        <div className="">
            <Star/>
            <SmollTitle className={'text-secondary py-5'} smollText={'Luxury Hotel'}/>
            <Title className={'text-textDark'} titleText={'Junior Suite'}/>
            <Peragrap className={'py-5 text-secondary'} peraText={"Hotel non lorem ac erat suscipit bibendum nulla facilisi. Sedeuter nunc volutpat miss sapien vel conseyen turpeutionyer masin libero sevenion vusetion viventa augue sit amet hendrerit vestibulum. Duisteyerion venenatis lacus gravida eros ut turpis interdum ornare.Interdum et malesu they adamale fames ac anteipsu pimsine faucibus curabitur arcu site feugiat in tortor in, volutpat sollicitudin libero. Hotel non lorem acer suscipit bibendum vulla facilisi nedeuter nunc volutpa mollis sapien velet conseyer turpeutionyer masin libero sempe mollis."}/>
            <div className='flex flex-col md:flex-row lg:flex-row gap-5'>
            <div className=''> 
                <Heading className={'text-2xl text-textDark font-gilda py-3'} text={'Check in'} as={'h4'}/>
                <div className="flex items-center gap-x-2">
                    <TiTick className='text-primary'/>
                    <Peragrap className={'text-secondary'} peraText={'Check-in from 9:00 AM - anytime'}/>
                </div>
                <div className="flex items-center gap-x-2">
                    <TiTick className='text-primary'/>
                    <Peragrap className={'text-secondary'} peraText={'Early check-in subject to availability'}/>
                </div>
            </div>

            <div className=''> 
                <Heading className={'text-2xl text-textDark font-gilda py-3'} text={'Check out'} as={'h4'}/>
                <div className="flex items-center gap-x-2">
                    <TiTick className='text-primary'/>
                    <Peragrap className={'text-secondary'} peraText={'Check-out before noon'}/>
                </div>
                <div className="flex items-center gap-x-2">
                    <TiTick className='text-primary'/>
                    <Peragrap className={'text-secondary'} peraText={'Express check-out'}/>
                </div>
            </div>
            </div>

            <Heading className={'text-2xl text-textDark font-gilda pt-5'} text={'Special check-in instructions'} as={'h4'}/>
            <Peragrap className={'text-secondary'} peraText={'Guests will receive an email 5 days before arrival with check-in instructions; front desk staff will greet guests on arrival For more details, please contact the property using the information on the booking confirmation.'}/>
            <Heading className={'text-2xl text-textDark font-gilda pt-3'} text={'Pets'} as={'h4'}/>
            <Peragrap className={'text-secondary'} peraText={'Pets not allowed'}/>
            <Heading className={'text-2xl text-textDark font-gilda pt-3'} text={'Children and extra beds'} as={'h4'}/>
            <Peragrap className={'text-secondary'} peraText={'Children are welcome Kids stay free! Children stay free when using existing bedding; children may not be eligible for complimentary breakfast Rollaway/extra beds are available for $ 10 per day.'}/>
        </div>
        <Link href="/roomes/room2">
        <Button type="submit" className="w-[25%] md:w-[20%] lg:w-[10%] py-3 bg-primary mt-3 tracking-widest hover:bg-black/90 duration-100" btnText="Check Now"/>
        </Link>
        
            
    </Container>
    </div>
    </>
  )
}




export default RoomDetails