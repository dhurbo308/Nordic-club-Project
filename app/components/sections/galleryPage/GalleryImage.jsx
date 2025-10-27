import React from "react";
import Container from "../../common/Container";
import SmollTitle from "../../common/SmollTitle";
import Title from "../../common/Title";
import galleryImage1 from "@/public/images/galleryImage1.png"
import galleryImage2 from "@/public/images/galleryImage2.png"
import galleryImage3 from "@/public/images/galleryImage3.png"
import galleryImage4 from "@/public/images/galleryImage4.png"
import galleryImage5 from "@/public/images/galleryImage5.png"
import galleryImage6 from "@/public/images/galleryImage6.png"
import galleryImage7 from "@/public/images/galleryImage7.png"
import galleryImage8 from "@/public/images/galleryImage8.png"
import Flex from "../../common/Flex";
import Image from 'next/image'
const GalleryIamge=()=>{
    const imageCollection1 =[galleryImage1, galleryImage2, galleryImage3]
    const imageCollection2 =[galleryImage4, galleryImage5]
    const imageCollection3 =[galleryImage6, galleryImage7, galleryImage8]

    const title1 = ["Junior","Double", "Family"]
    const title2 = ["Double" , "Anterior"]
    const title3 = ["Dining","Double", "Bathroom"]
    return (
        <>
        <div className="bg-white pt-20 pb-25">
            <Container>
                <SmollTitle className={'text-black py-5'} smollText={'Images'}/>
                <Title className="text-black" titleText="Image Gallery"/> 
                <div className="px-3 mt-15">
                    <Flex>
                        {imageCollection1.map((item,index)=>(
                            <div key={index} className="w-full lg:w-[32%] relative pt-20 lg:pt-0 ">
                                <Image className="w-full" src={item} alt={title1[index]}/>
                            </div>
                        ))}  
                    </Flex>
                </div>

                <div className="px-2 mt-7">
                    <Flex >
                        {imageCollection2.map((item,index)=>(
                            <div key={index} className="w-full lg:w-[49%] relative ">
                                <Image className="w-full" src={item} alt={title2[index]}/>
                            </div>
                        ))}  
                    </Flex>
                </div>
                <div className="px-3 mt-7">
                    <Flex >
                        {imageCollection3.map((item,index)=>(
                            <div key={index} className="w-full lg:w-[32%] relative pt-20 lg:pt-0">
                                <Image className="w-full" src={item} alt={title3[index]}/>
                            </div>
                        ))}  
                    </Flex>
                </div>
            </Container>
        </div>
        </>
    )
}
export default GalleryIamge