import React from "react";
import Container from "../../common/Container";
import teamImage1 from "@/public/images/teamImage1.png"
import teamImage2 from "@/public/images/teamImage2.png"
import teamImage3 from "@/public/images/teamImage3.png"
import teamImage4 from "@/public/images/teamImage4.png"
import teamImage5 from "@/public/images/teamImage5.png"
import teamImage6 from "@/public/images/teamImage6.png"
import Flex from "../../common/Flex";
import Image from "next/image";
const TeamMember= ()=>{
    const imageCollection1 =[teamImage1,teamImage2,teamImage3]
    const imageCollection2 =[teamImage4,teamImage5,teamImage6]

    const title1 = [ "teamImage1", "teamImage2","teamImage3" ]
    const title2 = [ "teamImage4", "teamImage5","teamImage6" ]
    return (
        <>
        <div className="bg-[#F8F5F0] pt-40 pb-15">
            <Container>
                <div className="px-3">
                    <Flex className={"gap-7"}>
                      {imageCollection1.map((item, index)=>(
                        <div className=" w-full lg: w-[28%] relative pt-20 lg:pt-0 ">
                            <Image className="w-full" src={item} alt={title1[index]}/>
                        </div>
                      ))}
                    </Flex>
                </div>

                <div className="px-3 mt-8">
                    <Flex className={"gap-7"}>
                      {imageCollection2.map((item, index)=>(
                        <div className=" w-full lg: w-[28%] relative pt-20 lg:pt-0 ">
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
export default TeamMember