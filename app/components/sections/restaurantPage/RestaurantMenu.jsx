import React from 'react'
import Container from '../../common/Container'
import SmollTitle from '../../common/SmollTitle'
import Title from '../../common/Title'
import Link from 'next/link'
import Flex from '../../common/Flex'
import Heading from '../../common/Heading'
import Peragrap from '../../common/Peragrap'

const RestaurantMenu = () => {
  return (
    <>
    <div className="bg-black py-15 px-3">
        <Container>
            <div className="text-center">
                <SmollTitle className={'text-primary'} smollText={'Luxury Hotel'}/>
                <Title className={'text-white'} titleText={'Restaurant Menu'}/>
                <ul className='flex items-center flex-wrap lg:gap-x-15 justify-center py-5'>
                    {[
                        {name:"Dessert", path:'/'},
                        {name:"Starter", path:'/'},
                        {name:"Mains", path:'/'},
                        {name:"Salads", path:'/'},
                    ].map((item, index)=>(
                        <Link key={index} href={item.path}><li className='text-xl text-white font-gilda border-1 border-black hover:border-1 hover:border-primary px-5 py-2'>{item.name}</li></Link>
                    ))}
                    
                </ul>

                <Flex className={'lg:flex-row flex-col'}>
                    <div className="lg:w-[48%]">
                        <div className="py-6">
                            <Flex className={'border-dashed border-1 border-b-primary py-1'}>
                            <Heading className={'text-xl text-primary font-gilda'} text={'Mozzarella Dippers'} as={'h6'}/>
                            <Heading className={'text-xl text-white font-gilda'} text={'27$'} as={'h6'}/>
                        </Flex>
                        <Peragrap className={'text-secdenWhite text-left'} peraText={'Fried mozzarella sticks, marinara sauce'}/>
                        </div>
                        <div className="">
                            <Flex className={'border-dashed border-1 border-b-primary py-1'}>
                            <Heading className={'text-xl text-primary font-gilda'} text={'Caesar Salad'} as={'h6'}/>
                            <Heading className={'text-xl text-white font-gilda'} text={'15$'} as={'h6'}/>
                        </Flex>
                        <Peragrap className={'text-secdenWhite text-left'} peraText={'Classic Caesar salad, croutons, parmesan'}/>
                        </div>
                        <div className="py-6">
                            <Flex className={'border-dashed border-1 border-b-primary py-1'}>
                            <Heading className={'text-xl text-primary font-gilda'} text={'Grilled Chicken'} as={'h6'}/>
                            <Heading className={'text-xl text-white font-gilda'} text={'22$'} as={'h6'}/>
                        </Flex>
                        <Peragrap className={'text-secdenWhite text-left'} peraText={'Grilled chicken breast, seasonal vegetables'}/>
                        </div>
                    </div>

                    {/* ========================= */}


                    <div className="lg:w-[48%]">
                        <div className="py-6">
                            <Flex className={'border-dashed border-1 border-b-primary py-1'}>
                            <Heading className={'text-xl text-primary font-gilda'} text={'Mozzarella Dippers'} as={'h6'}/>
                            <Heading className={'text-xl text-white font-gilda'} text={'27$'} as={'h6'}/>
                        </Flex>
                        <Peragrap className={'text-secdenWhite text-left'} peraText={'Fried mozzarella sticks, marinara sauce'}/>
                        </div>
                        <div className="">
                            <Flex className={'border-dashed border-1 border-b-primary py-1'}>
                            <Heading className={'text-xl text-primary font-gilda'} text={'Caesar Salad'} as={'h6'}/>
                            <Heading className={'text-xl text-white font-gilda'} text={'15$'} as={'h6'}/>
                        </Flex>
                        <Peragrap className={'text-secdenWhite text-left'} peraText={'Classic Caesar salad, croutons, parmesan'}/>
                        </div>
                        <div className="py-6">
                            <Flex className={'border-dashed border-1 border-b-primary py-1'}>
                            <Heading className={'text-xl text-primary font-gilda'} text={'Grilled Chicken'} as={'h6'}/>
                            <Heading className={'text-xl text-white font-gilda'} text={'22$'} as={'h6'}/>
                        </Flex>
                        <Peragrap className={'text-secdenWhite text-left'} peraText={'Grilled chicken breast, seasonal vegetables'}/>
                        </div>
                    </div>  
                </Flex>
            </div>
        </Container>
    </div>
    </>
  )
}

export default RestaurantMenu