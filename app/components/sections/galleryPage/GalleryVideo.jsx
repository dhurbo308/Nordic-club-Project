// import React from "react";
// import galleryVideo1 from "@/public/images/galleryVideo1.png"
// import galleryVideo2 from "@/public/images/galleryVideo2.png"
// import galleryVideo3 from "@/public/images/galleryVideo3.png"
// import galleryVideo4 from "@/public/images/galleryVideo4.png"
// import galleryVideo5 from "@/public/images/galleryVideo5.png"
// import Container from "../../common/Container";
// import SmollTitle from "../../common/SmollTitle";
// import Title from "../../common/Title";
// import Flex from "../../common/Flex";
// import Image from "next/image";
// const GalleryVideo=()=>{
//     const imageCollection1 =[ galleryVideo1, galleryVideo2 ]
//     const imageCollection2 =[ galleryVideo3, galleryVideo4, galleryVideo5 ]

//     const title1 =['galleryVideo1', 'galleryVideo2']
//     const title2 =['galleryVideo3', 'galleryVideo4','galleryVideo5']
//     return (
//         <>
//         <div className="bg-[#F8F5F0] pt-20 pb-20">
//             <Container>
//                 <SmollTitle className={'text-black py-5'} smollText={'Video'}/>
//                 <Title className="text-black" titleText="Video Gallery"/> 
//                 <div className="px-2 ">
//                     <Flex >
//                         {imageCollection1.map((item,index)=>(
//                             <div key={index} className="w-full lg:w-[49%] relative ">
//                                 <Image className="w-full" src={item} alt={title1[index]}/>
//                             </div>
//                         ))}  
//                     </Flex>
//                 </div>

//                 <div className="px-3 mt-8">
//                     <Flex>
//                         {imageCollection2.map((item,index)=>(
//                             <div key={index} className="w-full lg:w-[32%] relative pt-20 lg:pt-0 ">
//                                 <Image className="w-full" src={item} alt={title1[index]}/>
//                             </div>
//                         ))}  
//                     </Flex>
//                 </div>

//             </Container>
//         </div>
//         </>
//     )
// }
// export default GalleryVideo

import React from "react";
import galleryVideo1 from "@/public/images/galleryVideo1.png";
import galleryVideo2 from "@/public/images/galleryVideo2.png";
import galleryVideo3 from "@/public/images/galleryVideo3.png";
import galleryVideo4 from "@/public/images/galleryVideo4.png";
import galleryVideo5 from "@/public/images/galleryVideo5.png";
import Container from "../../common/Container";
import SmollTitle from "../../common/SmollTitle";
import Title from "../../common/Title";
import Image from "next/image";

const GalleryVideo = () => {
  const imageCollection1 = [galleryVideo1, galleryVideo2];
  const imageCollection2 = [galleryVideo3, galleryVideo4, galleryVideo5];

  const title1 = ["Gallery Video 1", "Gallery Video 2"];
  const title2 = ["Gallery Video 3", "Gallery Video 4", "Gallery Video 5"];

  const renderRow = (images, titles, cols) => (
    <div
      className={`
        grid grid-cols-1 
        sm:grid-cols-${cols} 
        md:grid-cols-${cols} 
        gap-6 mt-10
      `}
    >
      {images.map((item, index) => (
        <div
          key={index}
          className="relative overflow-hidden rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300"
        >
          <Image
            src={item}
            alt={titles[index]}
            className="w-full h-auto object-cover hover:scale-105 transition-transform duration-500"
            placeholder="blur"
          />
          {/* Optional video title overlay */}
          <div className="absolute bottom-0 left-0 right-0 bg-black/50 text-white text-center py-2 text-sm font-condensed opacity-0 hover:opacity-100 transition-opacity duration-300">
            {titles[index]}
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="bg-[#F8F5F0] py-20">
      <Container>
        {/* Section Header */}
        <div className="text-left">
          <SmollTitle className="text-black text-lg py-5" smollText="Videos" />
          <Title className="text-black text-5xl" titleText="Video Gallery" />
        </div>

        {/* First Row: 2 videos */}
        {renderRow(imageCollection1, title1, 2)}

        {/* Second Row: 3 videos */}
        {renderRow(imageCollection2, title2, 3)}
      </Container>
    </div>
  );
};

export default GalleryVideo;
