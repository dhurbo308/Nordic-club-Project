//1 whitout animation
import React from 'react'
import Container from '../common/Container'
import Heading from '../common/Heading'
import Image from 'next/image'
import newsOne from '@/public/images/newsOne.png'
import newsTwo from '@/public/images/newsTwo.png'
import newsThree from '@/public/images/newsThree.png'
import Flex from '../common/Flex'
import SmollTitle from '../common/SmollTitle'
import Title from '../common/Title'

const OurNews = () => {
    const image = [newsOne, newsTwo, newsThree]
    const title = ['restaurant','SPA', 'Bathrooms']
  return (
    <>
    <div className="bg-black pt-20 pb-25">
        <Container>
        <div className="px-3">
        <SmollTitle className={'pt-5 text-primary'} smollText={'hotel blog'}/>
        <Title className={'text-white lg:pb-3'} titleText={'Our News'}/>
       <Flex className={'lg:flex-row md:flex-row md:gap-2 sm:flex-row sm:gap-2 flex-col'}>
         {image.map((item, index)=>(
            <div key={index} className="w-full lg:w-[32%] relative pt-20 lg:pt-0">
            <Image className='w-full hover:scale-105 transition-transform duration-500' src={item} alt={title[index]}/>
            <div key={index} className="bg-white w-[250px] p-5 absolute -bottom-30 left-1/2 -translate-1/2">
                <Heading className={'text-xs text-primary font-condensed tracking-letter uppercase pb-1'} text={title[index]} as={'h5'}/>
                <Heading className={'text-2xl text-textDark font-gilda '} text={'Historic restaurant Renovented'} as={'h3'}/>
            </div>
        </div>
        ))}
       </Flex>
        
        </div>
        </Container>
    </div>
    </>
  )
}

export default OurNews

//2 with animation
// import React from 'react'
// import Container from '../common/Container'
// import Heading from '../common/Heading'
// import Image from 'next/image'
// import newsOne from '@/public/images/newsOne.png'
// import newsTwo from '@/public/images/newsTwo.png'
// import newsThree from '@/public/images/newsThree.png'
// import Flex from '../common/Flex'
// import SmollTitle from '../common/SmollTitle'
// import Title from '../common/Title'

// const OurNews = () => {
//   const image = [newsOne, newsTwo, newsThree]
//   const title = ['restaurant', 'SPA', 'Bathrooms']

//   return (
//     <>
//       <div className="bg-black pt-20 pb-25">
//         <Container>
//           <div className="px-3">
//             <SmollTitle className={'pt-5 text-primary'} smollText={'hotel blog'} />
//             <Title className={'text-white lg:pb-3'} titleText={'Our News'} />

//             <Flex className={'lg:flex-row md:flex-row md:gap-2 sm:flex-row sm:gap-2 flex-col'}>
//               {image.map((item, index) => (
//                 <div
//                   key={index}
//                   className="group w-full lg:w-[32%] relative pt-20 lg:pt-0 overflow-hidden"
//                 >
//                   {/* Image */}
//                   <Image
//                     className="w-full transition-transform duration-500 group-hover:scale-105"
//                     src={item}
//                     alt={title[index]}
//                   />

//                   {/* Info Box (moves up on hover) */}
//                   <div
//                     className="
//                       bg-white w-[250px] p-5 absolute 
//                       bottom-1 left-1/2 -translate-x-1/2 
//                       transition-all duration-500
//                       group-hover:-translate-y-3
//                       shadow-lg rounded-md
//                     "
//                   >
//                     <Heading
//                       className="text-xs text-primary font-condensed tracking-letter uppercase pb-1"
//                       text={title[index]}
//                       as="h5"
//                     />
//                     <Heading
//                       className="text-2xl text-textDark font-gilda"
//                       text="Historic restaurant Renovented"
//                       as="h3"
//                     />
//                   </div>

//                 </div>
//               ))}
//             </Flex>
//           </div>
//         </Container>
//       </div>
//     </>
//   )
// }

// export default OurNews
