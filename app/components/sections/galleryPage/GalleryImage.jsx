// import React from "react";
// import Container from "../../common/Container";
// import SmollTitle from "../../common/SmollTitle";
// import Title from "../../common/Title";
// import galleryImage1 from "@/public/images/galleryImage1.png"
// import galleryImage2 from "@/public/images/galleryImage2.png"
// import galleryImage3 from "@/public/images/galleryImage3.png"
// import galleryImage4 from "@/public/images/galleryImage4.png"
// import galleryImage5 from "@/public/images/galleryImage5.png"
// import galleryImage6 from "@/public/images/galleryImage6.png"
// import galleryImage7 from "@/public/images/galleryImage7.png"
// import galleryImage8 from "@/public/images/galleryImage8.png"
// import Flex from "../../common/Flex";
// import Image from 'next/image'
// const GalleryIamge=()=>{
//     const imageCollection1 =[galleryImage1, galleryImage2, galleryImage3]
//     const imageCollection2 =[galleryImage4, galleryImage5]
//     const imageCollection3 =[galleryImage6, galleryImage7, galleryImage8]

//     const title1 = ["Junior","Double", "Family"]
//     const title2 = ["Double" , "Anterior"]
//     const title3 = ["Dining","Double", "Bathroom"]
//     return (
//         <>
//         <div className="bg-white pt-20 pb-25">
//             <Container>
//                 <SmollTitle className={'text-black py-5'} smollText={'Images'}/>
//                 <Title className="text-black" titleText="Image Gallery"/> 
//                 <div className="px-3 mt-15">
//                     <Flex>
//                         {imageCollection1.map((item,index)=>(
//                             <div key={index} className="w-full lg:w-[32%] relative pt-20 lg:pt-0 ">
//                                 <Image className="w-full md:w-[90%]" src={item} alt={title1[index]}/>
//                             </div>
//                         ))}  
//                     </Flex>
//                 </div>

//                 <div className="px-2 mt-7">
//                     <Flex >
//                         {imageCollection2.map((item,index)=>(
//                             <div key={index} className="w-full lg:w-[49%] relative ">
//                                 <Image className="w-full" src={item} alt={title2[index]}/>
//                             </div>
//                         ))}  
//                     </Flex>
//                 </div>
//                 <div className="px-3 mt-7">
//                     <Flex >
//                         {imageCollection3.map((item,index)=>(
//                             <div key={index} className="w-full lg:w-[32%] relative pt-20 lg:pt-0">
//                                 <Image className="w-full" src={item} alt={title3[index]}/>
//                             </div>
//                         ))}  
//                     </Flex>
//                 </div>
//             </Container>
//         </div>
//         </>
//     )
// }
// export default GalleryIamge

import React from "react";
import Container from "../../common/Container";
import SmollTitle from "../../common/SmollTitle";
import Title from "../../common/Title";
import galleryImage1 from "@/public/images/galleryImage1.png";
import galleryImage2 from "@/public/images/galleryImage2.png";
import galleryImage3 from "@/public/images/galleryImage3.png";
import galleryImage4 from "@/public/images/galleryImage4.png";
import galleryImage5 from "@/public/images/galleryImage5.png";
import galleryImage6 from "@/public/images/galleryImage6.png";
import galleryImage7 from "@/public/images/galleryImage7.png";
import galleryImage8 from "@/public/images/galleryImage8.png";
import Image from "next/image";

const GalleryImage = () => {
  const row1 = [galleryImage1, galleryImage2, galleryImage3];
  const row2 = [galleryImage4, galleryImage5];
  const row3 = [galleryImage6, galleryImage7, galleryImage8];

  const titles1 = ["Junior", "Double", "Family"];
  const titles2 = ["Double", "Anterior"];
  const titles3 = ["Dining", "Double", "Bathroom"];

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
          className="relative overflow-hidden rounded-xl shadow-md hover:shadow transition-shadow duration-300"
        >
          <Image
            src={item}
            alt={titles[index]}
            className="w-full h-auto object-cover hover:scale-105 transition-transform duration-500"
            placeholder="blur"
          />
          <div className="absolute bottom-0 left-0 right-0 bg-black/50 text-white text-center py-2 text-sm font-condensed opacity-0 hover:opacity-100 transition-opacity duration-300">
            {titles[index]}
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="bg-white py-20">
      <Container>
        {/* Section Heading */}
        <div className="text-left  md:text-left">
          <SmollTitle className="text-black text-lg py-5" smollText="Images" />
          <Title className="text-black text-5xl" titleText="Image Gallery" />
        </div>

        {/* First row - 3 images */}
        {renderRow(row1, titles1, 3)}

        {/* Second row - 2 images */}
        {renderRow(row2, titles2, 2)}

        {/* Third row - 3 images */}
        {renderRow(row3, titles3, 3)}
      </Container>
    </div>
  );
};

export default GalleryImage;
