import React from 'react'
import Container from '../../common/Container'
import Star from '../../common/Star'
import SmollTitle from '../../common/SmollTitle'
import Title from '../../common/Title'
import Peragrap from '../../common/Peragrap'
import Heading from '../../common/Heading'
import { WiTime9 } from "react-icons/wi";
import { RestaurantAboutBgColor } from '@/app/constants/colors'

const RestaurantAbout = () => {
  return (
    <>
    <div style={{ backgroundColor: RestaurantAboutBgColor }} className="py-20 px-3">
        <Container>
        <div className="">
            <Star/>
            <SmollTitle className={'text-secondary py-5'} smollText={'An Experience for the Senses'}/>
            <Title className={'text-textDark'} titleText={'The Restaurant'}/>
            <Peragrap className={'py-5 text-secondary'} peraText={"Led by Chef de Micheal Martin, The Restaurant is celebrated for its excellent cuisine and unique ambience. The gorgeous dining room features three open studio kitchens, allowing you to enjoy the sights and sounds of the culinary artistry on display. The menu showcases both Asian and European influences, with a tempting selection of classic favorites and creative dishes for you to sample. Cheese connoisseurs will be drawn to the The Wine and Cheese Cellar, housed in five-meter-high glass walls, where our knowledgeable staff can introduce you to some of New York's greatest culinary treasures."}/>
            <Heading className={'text-2xl text-textDark font-gilda py-3'} text={'Hours'} as={'h4'}/>
            <div className="flex items-center gap-x-2">
                <WiTime9 className='text-primary'/>
                <Peragrap className={'text-secondary'} peraText={'Breakfast: 7.00 am – 11.00 am (daily)'}/>
            </div>
            <div className="flex items-center gap-x-2">
                <WiTime9 className='text-primary'/>
                <Peragrap className={'text-secondary'} peraText={'Lunch: 12.00 noon – 2.00 pm (daily)'}/>
            </div>
            <div className="flex items-center gap-x-2">
                <WiTime9 className='text-primary'/>
                <Peragrap className={'text-secondary'} peraText={'Dinner: open from 6.30 pm, last order at 10.00 pm (daily)'}/>
            </div>

            <Heading className={'text-2xl text-textDark font-gilda pt-5'} text={'Dress Code'} as={'h4'}/>
            <Peragrap className={'text-secondary'} peraText={'Smart casual (no shorts, hats, or sandals permitted)'}/>
            <Heading className={'text-2xl text-textDark font-gilda pt-3'} text={'Terrace'} as={'h4'}/>
            <Peragrap className={'text-secondary'} peraText={'Open for drinks only'}/>
        </div>
    </Container>
    </div>
    </>
  )
}




export default RestaurantAbout