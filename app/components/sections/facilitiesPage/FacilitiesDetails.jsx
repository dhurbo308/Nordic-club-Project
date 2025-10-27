import React from "react";
import Container from "../../common/Container";
import facilitiesDetails1 from "@/public/images/facilitiesDetails1.png"
import facilitiesDetails2 from "@/public/images/facilitiesDetails2.png"
import facilitiesDetails3 from "@/public/images/facilitiesDetails3.png"
import facilitiesDetails4 from "@/public/images/facilitiesDetails4.png"
import facilitiesDetails5 from "@/public/images/facilitiesDetails5.png"
import facilitiesDetails6 from "@/public/images/facilitiesDetails6.png"
import Flex from "../../common/Flex";
import Image from 'next/image'

const FacilitiesDetails=()=>{
    const image1=[facilitiesDetails1,facilitiesDetails2,facilitiesDetails3]
    const image2=[facilitiesDetails4,facilitiesDetails5,facilitiesDetails6]

    const title1=["facilitiesDetails1","facilitiesDetails2","facilitiesDetails3"]
    const title2=["facilitiesDetails4","facilitiesDetails5","facilitiesDetails6"]
    return(
        <>
        <div className="bg-[#F8F5F0] pt-20 pb-25">
            <Container>
                <div className="px-3">
                    <Flex>
                        {image1.map((item,index)=>(
                            <div key={index} className="w-full lg:w-[32%] relative pt-20 lg:pt-0 ">
                                <Image className="w-full" src={item} alt={title1[index]}/>
                            </div>
                        ))}  
                    </Flex>
                </div>

                <div className="px-3 mt-15">
                    <Flex>
                        {image2.map((item,index)=>(
                            <div key={index} className="w-full lg:w-[32%] relative pt-20 lg:pt-0">
                                <Image className="w-full" src={item} alt={title2[index]}/>
                            </div>
                        ))}  
                    </Flex>
                </div>

            </Container>
        </div>
        </>
    )
}
export default FacilitiesDetails