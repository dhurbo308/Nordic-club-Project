// import React from 'react'
// import Container from '../common/Container'
// import Flex from '../common/Flex'
// import Heading from '../common/Heading'
// import Peragrap from '../common/Peragrap'
// import { HiOutlinePhoneArrowDownLeft } from "react-icons/hi2";
// import Image from 'next/image'
// import extraOne from '@/public/images/extraOne.png'
// import extraTwo from '@/public/images/extraTwo.png'
// import SmollTitle from '../common/SmollTitle'
// import Title from '../common/Title'
// import { ExtraServiceBgColor } from '@/app/constants/colors'

// const ExtraService = () => {
//   return (
//     <>
//     <div style={{ backgroundColor: ExtraServiceBgColor }} className="py-20">
//         <Container>
//             <Flex className={'lg:flex-row flex-col gap-y-4'}>
//                 <div className="bg-black lg:w-[32%] py-7 px-4">
//                     <SmollTitle className={'text-primary'} smollText={'Best Prices'}/>
//                     <Title className={'text-white'} titleText={'Extra Services'}/>
//                     <Peragrap className={'py-4 text-white'} peraText={'The best prices for your relaxing vacation. The utanislen quam nestibulum ac quame odion elementum sceisue the aucan. '}/>
//                     <Peragrap className={'text-white py-4'} peraText={'Orci varius natoque penatibus et magnis disney parturient monte nascete ridiculus mus nellen etesque habitant morbine.'}/>
//                     <div className="flex items-center pt-6">
//                     <div className="">
//                     <HiOutlinePhoneArrowDownLeft className='size-12 text-primary'/>
//                     </div>
//                     <div className="">
//                     <Heading className={'text-[15px] text-primary font-barlow'} text={'Reservation'} as={'h6'}/>
//                     <Heading className={'text-[27px] text-primary font-barlow'} text={'855 1010 555'} as={'h4'}/>
//                     </div>
//                     </div>
//                 </div>
//                 <div className="w-full bg-accent lg:w-[32%]">
//                     <Image className='w-full' src={extraOne} alt='extraOne.png'/>
//                     <div className="px-4 py-8">
//                         <Heading className={'text-textDark text-2xl font-gilda'} text={'Room Cleaning'} as={'h4'}/>
//                         <Heading className={'text-primary text-[40px] font-gilda'} text={<><span>$50</span><span className='text-base text-secondary font-barlow'>/ daily</span></>} as={'h4'}/>
//                         <div className="flex items-center gap-x-1">
//                             <div className="w-[5px] h-[5px] rounded-full bg-secondary"></div>
//                             <Peragrap className={'text-black'} peraText={'Hotel ut nisan the duru'}/>
//                         </div>
//                         <div className="flex items-center gap-x-1">
//                             <div className="w-[5px] h-[5px] rounded-full bg-secondary"></div>
//                             <Peragrap className={'text-black'} peraText={'Orci miss natoque vasa ince'}/>
//                         </div>
//                         <div className="flex items-center gap-x-1">
//                             <div className="w-[5px] h-[5px] rounded-full bg-secondary"></div>
//                             <Peragrap className={'text-black'} peraText={'Clean sorem ipsum morbin'}/>
//                         </div>
//                     </div>
//                 </div>

//                 <div className="w-full bg-accent lg:w-[32%]">
//                     <Image className='w-full' src={extraTwo} alt='extraTwo.png'/>
//                     <div className="px-4 py-8">
//                         <Heading className={'text-textDark text-2xl font-gilda'} text={'Drinks included'} as={'h4'}/>
//                         <Heading className={'text-primary text-[40px] font-gilda'} text={<><span>$30</span><span className='text-base text-secondary font-barlow'>/ daily</span></>} as={'h4'}/>
//                         <div className="flex items-center gap-x-1">
//                             <div className="w-[5px] h-[5px] rounded-full bg-secondary"></div>
//                             <Peragrap className={'text-black'} peraText={'Hotel ut nisan the duru'}/>
//                         </div>
//                         <div className="flex items-center gap-x-1">
//                             <div className="w-[5px] h-[5px] rounded-full bg-secondary"></div>
//                             <Peragrap className={'text-black'} peraText={'Orci miss natoque vasa ince'}/>
//                         </div>
//                         <div className="flex items-center gap-x-1">
//                             <div className="w-[5px] h-[5px] rounded-full bg-secondary"></div>
//                             <Peragrap className={'text-black'} peraText={'Clean sorem ipsum morbin'}/>
//                         </div>
//                     </div>
//                 </div>
                
//             </Flex>
//             <div className="flex items-center justify-center gap-x-3 pt-15">
//                 <div className="w-3 h-3 rounded-full border-2 border-yellow-500 hover:bg-yellow-500"></div>
//                 <div className="w-3 h-3 rounded-full border-2 border-yellow-500 hover:bg-yellow-500"></div>
//                 <div className="w-3 h-3 rounded-full border-2 border-yellow-500 hover:bg-yellow-500"></div>
//             </div>
//         </Container>
//     </div>
//     </>
//   )
// }

// export default ExtraService

import React from 'react'
import Container from '../common/Container'
import Flex from '../common/Flex'
import Heading from '../common/Heading'
import Peragrap from '../common/Peragrap'
import { HiOutlinePhoneArrowDownLeft } from "react-icons/hi2";
import Image from 'next/image'
import extraOne from '@/public/images/extraOne.png'
import extraTwo from '@/public/images/extraTwo.png'
import SmollTitle from '../common/SmollTitle'
import Title from '../common/Title'
import { ExtraServiceBgColor } from '@/app/constants/colors'

const ExtraService = ({ bgColor }) => {
  return (
    <div style={{ backgroundColor: bgColor || ExtraServiceBgColor }} className="py-20">
      <Container>
        <Flex className={'lg:flex-row md:flex-row md:gap-1 flex-col gap-y-4'}>
          <div className="bg-black lg:w-[32%] py-7 px-4">
            <SmollTitle className={'text-primary'} smollText={'Best Prices'} />
            <Title className={'text-white'} titleText={'Extra Services'} />
            <Peragrap className={'py-4 text-white'} peraText={'The best prices for your relaxing vacation. The utanislen quam nestibulum ac quame odion elementum sceisue the aucan.'} />
            <Peragrap className={'text-white py-4'} peraText={'Orci varius natoque penatibus et magnis disney parturient monte nascete ridiculus mus nellen etesque habitant morbine.'} />
            <div className="flex items-center pt-6">
              <HiOutlinePhoneArrowDownLeft className='size-12 text-primary' />
              <div className="ml-3">
                <Heading className={'text-[15px] text-primary font-barlow'} text={'Reservation'} as={'h6'} />
                <Heading className={'text-[27px] text-primary font-barlow'} text={'855 1010 555'} as={'h4'} />
              </div>
            </div>
          </div>

          {/* Card 1 */}
          <div className="w-full bg-accent lg:w-[32%]">
            <Image className='w-full' src={extraOne} alt='extraOne.png' />
            <div className="px-4 py-8">
              <Heading className={'text-textDark text-2xl font-gilda'} text={'Room Cleaning'} as={'h4'} />
              <Heading className={'text-primary text-[40px] font-gilda'} text={<><span>$50</span><span className='text-base text-secondary font-barlow'>/ daily</span></>} as={'h4'} />
              <div className="flex items-center gap-x-1">
                <div className="w-[5px] h-[5px] rounded-full bg-secondary"></div>
                <Peragrap className={'text-black'} peraText={'Hotel ut nisan the duru'} />
              </div>
              <div className="flex items-center gap-x-1">
                <div className="w-[5px] h-[5px] rounded-full bg-secondary"></div>
                <Peragrap className={'text-black'} peraText={'Orci miss natoque vasa ince'} />
              </div>
              <div className="flex items-center gap-x-1">
                <div className="w-[5px] h-[5px] rounded-full bg-secondary"></div>
                <Peragrap className={'text-black'} peraText={'Clean sorem ipsum morbin'} />
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="w-full bg-accent lg:w-[32%]">
            <Image className='w-full' src={extraTwo} alt='extraTwo.png' />
            <div className="px-4 py-8">
              <Heading className={'text-textDark text-2xl font-gilda'} text={'Drinks included'} as={'h4'} />
              <Heading className={'text-primary text-[40px] font-gilda'} text={<><span>$30</span><span className='text-base text-secondary font-barlow'>/ daily</span></>} as={'h4'} />
              <div className="flex items-center gap-x-1">
                <div className="w-[5px] h-[5px] rounded-full bg-secondary"></div>
                <Peragrap className={'text-black'} peraText={'Hotel ut nisan the duru'} />
              </div>
              <div className="flex items-center gap-x-1">
                <div className="w-[5px] h-[5px] rounded-full bg-secondary"></div>
                <Peragrap className={'text-black'} peraText={'Orci miss natoque vasa ince'} />
              </div>
              <div className="flex items-center gap-x-1">
                <div className="w-[5px] h-[5px] rounded-full bg-secondary"></div>
                <Peragrap className={'text-black'} peraText={'Clean sorem ipsum morbin'} />
              </div>
            </div>
          </div>
        </Flex>

        <div className="flex items-center justify-center gap-x-3 pt-15">
          {[1, 2, 3].map((_, index) => (
            <div
              key={index}
              className="w-3 h-3 rounded-full border-2 border-yellow-500 hover:bg-yellow-500"
            ></div>
          ))}
        </div>
      </Container>
    </div>
  )
}

export default ExtraService

