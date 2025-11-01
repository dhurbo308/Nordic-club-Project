// import React from 'react'
// import Container from '../../common/Container'
// import Heading from '../../common/Heading'
// import Image from 'next/image'
// import newsDetailsPage1 from '@/public/images/newsDetailsPage1.png'
// import newsDetailsPage2 from '@/public/images/newsDetailsPage2.png'
// import newsDetailsPage3 from '@/public/images/newsDetailsPage3.png'
// import Flex from '../../common/Flex'

// const NewsDetailsPage = () => {
//     const image = [newsDetailsPage1, newsDetailsPage2, newsDetailsPage3]
//     const title = ['restaurant','SPA', 'Bathrooms']
//   return (
//     <>
//     <div className="bg-black pt-20 pb-25 ">
//       <Container>
//         <div className="px-3 ">
//        <Flex className={'lg:flex-row flex-col'}>
//          {image.map((item, index)=>(
//             <div key={index} className="w-full lg:w-[32%] relative pt-20 lg:pt-0">
//             <Image className='w-full' src={item} alt={title[index]}/>
//             <div key={index} className="bg-white w-[250px] p-5 absolute -bottom-30 left-1/2 -translate-1/2">
//                 <Heading className={'text-xs text-primary font-condensed tracking-letter uppercase pb-1'} text={title[index]} as={'h5'}/>
//                 <Heading className={'text-2xl text-textDark font-gilda '} text={'Historic restaurant Renovented'} as={'h3'}/>
//             </div>
//         </div>
//         ))}
//        </Flex>
//         </div>

//          <div className="px-3 mt-20">
//        <Flex className={'lg:flex-row flex-col gap-4'}>
//          {image.map((item, index)=>(
//             <div key={index} className="w-full lg:w-[32%] relative pt-20 lg:pt-0">
//             <Image className='w-full' src={item} alt={title[index]}/>
//             <div key={index} className="bg-white w-[250px] p-5 absolute -bottom-30 left-1/2 -translate-1/2">
//                 <Heading className={'text-xs text-primary font-condensed tracking-letter uppercase pb-1'} text={title[index]} as={'h5'}/>
//                 <Heading className={'text-2xl text-textDark font-gilda '} text={'Historic restaurant Renovented'} as={'h3'}/>
//             </div>
//         </div>
//         ))}
//        </Flex>
//         </div>
//       </Container>
//     </div>
//     </>
//   )
// }

// export default NewsDetailsPage
//2

import React from 'react'
import Container from '../../common/Container'
import Heading from '../../common/Heading'
import Image from 'next/image'
import newsDetailsPage1 from '@/public/images/newsDetailsPage1.png'
import newsDetailsPage2 from '@/public/images/newsDetailsPage2.png'
import newsDetailsPage3 from '@/public/images/newsDetailsPage3.png'
import newsDetailsPage4 from '@/public/images/newsDetailsPage4.png'
import newsDetailsPage5 from '@/public/images/newsDetailsPage5.png'
import newsDetailsPage6 from '@/public/images/newsDetailsPage6.png'
import Flex from '../../common/Flex'
import Button from '../../common/Button'

const NewsDetailsPage = () => {
  const image1 = [newsDetailsPage1, newsDetailsPage2, newsDetailsPage3]
  const image2 = [newsDetailsPage4, newsDetailsPage5, newsDetailsPage6]

  const title1 = ['restaurant', 'SPA', 'Bathrooms']
  const title2 = ['Health','Health','Design']

  //  Texts for the first section
  const firstSectionHeadings = [
    'Historic Restaurant Renovated',
    'Benefits Of Spa Treatments',
    'Hotel Bathroom Collections',
  ]

  //  Texts for the second section
  const secondSectionHeadings = [
    'Weight Loss With Fitness Health Club',
    'Benefits Of Swimming For Your Health',
    'Retro Lighting Design In The Hotels',
  ]

  return (
    <div className="bg-black pt-20 pb-25">
      <Container>

        {/* ---------- FIRST FLEX SECTION ---------- */}
        <div className="px-3">
          <Flex className="lg:flex-row md:flex-row md:gap-2 flex-col">
            {image1.map((item, index) => (
              <div
                key={index}
                className="w-full lg:w-[32%] relative pt-20 lg:pt-0 "
              >
                <Image className="w-full hover:scale-105 transition-transform duration-500" src={item} alt={title1[index]} />
                <div className="bg-white w-[250px] p-5 absolute -bottom-30 left-1/2 -translate-1/2">
                  <Heading
                    className="text-xs text-primary font-condensed tracking-letter uppercase pb-1"
                    text={title1[index]}
                    as="h5"
                  />
                  <Heading
                    className="text-xl text-textDark font-gilda"
                    text={firstSectionHeadings[index]} //  first set of texts
                    as="h3"
                  />
                </div>
              </div>
            ))}
          </Flex>
        </div>

        {/* ---------- SECOND FLEX SECTION ---------- */}
        <div className="px-3 mt-20">
          <Flex className="lg:flex-row md:flex-row md:gap-2 flex-col gap-4">
            {image2.map((item, index) => (
              <div
                key={index}
                className="w-full lg:w-[32%] relative pt-20 lg:pt-0"
              >
                <Image className="w-full hover:scale-105 transition-transform duration-500" src={item} alt={title2[index]} />
                <div className="bg-white w-[250px] p-5 absolute -bottom-30 left-1/2 -translate-1/2">
                  <Heading
                    className="text-xs text-primary font-condensed tracking-letter uppercase pb-1"
                    text={title2[index]}
                    as="h5"
                  />
                  <Heading
                    className="text-xl text-textDark font-gilda"
                    text={secondSectionHeadings[index]} //  second set of texts
                    as="h3"
                  />
                </div>
              </div>
            ))}
          </Flex>
        </div>
        {/* <div className='mt-15'>
          <Flex >
            <Button className={'w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center'}>1</Button>
            <Button className={'w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center'}>2</Button>
            <Button className={'w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center'}>3</Button>
          </Flex>
          
        </div> */}
        <div className="mt-28">
          <Flex className="justify-center items-center gap-3">
            <Button btnText={'<'} className="w-10 h-10 rounded-full border border-white text-white flex items-center justify-center hover:bg-primary transition">
              &lt;
            </Button>

            <Button btnText={'1'} className="w-10 h-10 rounded-full border border-white text-white text-sm flex items-center justify-center hover:bg-primary transition">
              1
            </Button>

            <Button btnText={'2'} className="w-10 h-10 rounded-full border border-white text-white font-gilda flex items-center justify-center hover:bg-primary transition">
              2
            </Button>

            <Button btnText={'3'} className="w-10 h-10 rounded-full border border-white text-white font-gilda flex items-center justify-center hover:bg-primary transition">
              3
            </Button>

            <Button btnText={'>'} className="w-10 h-10 rounded-full border border-white text-white flex items-center justify-center hover:bg-primary transition">
              &gt;
            </Button>
          </Flex>
        </div>

      </Container>
    </div>
  )
}

export default NewsDetailsPage




