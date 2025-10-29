import React from 'react'
import Container from '../../common/Container'
import Peragrap from '../../common/Peragrap'

const RestaurantHero = () => {
  return (
    <>
    <div className=" py-32 lg:py-64 h-[650] sm:h-auto md:h-[650] lg:h-[818] px-3  bg-[url('/images/restaurantBg.png')] bg-cover bg-center bg-no-repeat">
        <Container>
            <Peragrap className={'text-white '} peraText={"Welcome to the best five-star deluxe hotel in New York. Hotel elementum sesue the aucan vestibulum aliquam justo in sapien rutrum volutpat. Donec in quis the pellentesque velit. Donec id velit ac arcu posuere blane. Hotel ut nisl quam nestibulum ac quam nec odio elementum sceisue the aucan ligula. Orci varius natoque penatibus et magnis dis parturient monte nascete ridiculus mus nellentesque habitant morbine."}/>
        </Container>
    </div>
    </>
  )
}

export default RestaurantHero