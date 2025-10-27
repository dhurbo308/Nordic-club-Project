import React from "react";
import galleryVideo1 from "@/public/images/galleryVideo1.png"
import galleryVideo2 from "@/public/images/galleryVideo2.png"
import galleryVideo3 from "@/public/images/galleryVideo3.png"
import galleryVideo4 from "@/public/images/galleryVideo4.png"
import galleryVideo5 from "@/public/images/galleryVideo5.png"
import Container from "../../common/Container";
import SmollTitle from "../../common/SmollTitle";
import Title from "../../common/Title";
import Flex from "../../common/Flex";
import Image from "next/image";
const GalleryVideo=()=>{
    const imageCollection1 =[ galleryVideo1, galleryVideo2 ]
    const imageCollection2 =[ galleryVideo3, galleryVideo4, galleryVideo5 ]

    const title1 =['galleryVideo1', 'galleryVideo2']
    const title2 =['galleryVideo3', 'galleryVideo4','galleryVideo5']
    return (
        <>
        <div className="bg-[#F8F5F0] pt-20 pb-20">
            <Container>
                <SmollTitle className={'text-black py-5'} smollText={'Video'}/>
                <Title className="text-black" titleText="Video Gallery"/> 
                <div className="px-2 ">
                    <Flex >
                        {imageCollection1.map((item,index)=>(
                            <div key={index} className="w-full lg:w-[49%] relative ">
                                <Image className="w-full" src={item} alt={title1[index]}/>
                            </div>
                        ))}  
                    </Flex>
                </div>

                <div className="px-3 mt-8">
                    <Flex>
                        {imageCollection2.map((item,index)=>(
                            <div key={index} className="w-full lg:w-[32%] relative pt-20 lg:pt-0 ">
                                <Image className="w-full" src={item} alt={title1[index]}/>
                            </div>
                        ))}  
                    </Flex>
                </div>

            </Container>
        </div>
        </>
    )
}
export default GalleryVideo