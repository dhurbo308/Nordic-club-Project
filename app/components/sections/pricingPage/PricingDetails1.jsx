import React from "react";
import Container from "../../common/Container";
import Flex from "../../common/Flex";
import Image from "next/image";
import pricingDetailsImage1 from "@/public/images/pricingDetailsImage1.png"
import pricingDetailsImage2 from "@/public/images/pricingDetailsImage2.png"
import pricingDetailsImage3 from "@/public/images/pricingDetailsImage3.png"
import PricingDetails2 from "./PricingDetails2";
const PricingDetails1 = () =>{
    const PricingImageCollection = [pricingDetailsImage1, pricingDetailsImage2, pricingDetailsImage3]
    const title =["pricingDetailsImage1", "pricingDetailsImage2", "pricingDetailsImage3"]
    return (
        <>
        <div className="bg-white pt-20 pb-15">
            <Container>
                <div className="px-3">
                    <Flex className={"gap-7"}>
                      {PricingImageCollection.map((item, index)=>(
                        <div className=" w-full lg: w-[28%] relative pt-20 lg:pt-0 ">
                            <Image className="w-full" src={item} alt={title[index]}/>
                        </div>
                      ))}
                    </Flex>
                </div>
                
            </Container>
            <PricingDetails2/>
        </div>

        </>
    )
}
export default PricingDetails1