// import React from "react";
// import Container from "../../common/Container";
// import Flex from "../../common/Flex";
// import Image from "next/image";
// import pricingDetailsImage4 from "@/public/images/pricingDetailsImage4.png"
// import pricingDetailsImage2 from "@/public/images/pricingDetailsImage2.png"
// import pricingDetailsImage3 from "@/public/images/pricingDetailsImage3.png"
// const PricingDetails2 = () =>{
//     const PricingImageCollection = [pricingDetailsImage4, pricingDetailsImage2, pricingDetailsImage3]
//     const title =["pricingDetailsImage4", "pricingDetailsImage2", "pricingDetailsImage3"]
//     return (
//         <>
//         <div className="bg-black pt-20 pb-15">
//             <Container>
//                 <div className="px-3">
//                     <Flex className={"gap-7"}>
//                       {PricingImageCollection.map((item, index)=>(
//                         <div className=" w-full lg: w-[28%] relative pt-20 lg:pt-0 ">
//                             <Image className="w-full" src={item} alt={title[index]}/>
//                         </div>
//                       ))}
//                     </Flex>
//                 </div>
//             </Container>
//         </div>

//         </>
//     )
// }
// export default PricingDetails2

import React from "react";
import Container from "../../common/Container";
import Image from "next/image";
import pricingDetailsImage4 from "@/public/images/pricingDetailsImage4.png";
import pricingDetailsImage2 from "@/public/images/pricingDetailsImage2.png";
import pricingDetailsImage3 from "@/public/images/pricingDetailsImage3.png";

const PricingDetails2 = () => {
  const PricingImageCollection = [
    pricingDetailsImage4,
    pricingDetailsImage2,
    pricingDetailsImage3,
  ];

  const title = [
    "Pricing Details Image 4",
    "Pricing Details Image 2",
    "Pricing Details Image 3",
  ];

  return (
    <>
      <div className="bg-black pt-20 pb-16">
        <Container>
          <div
            className="
              grid 
              grid-cols-1 
              md:grid-cols-3 
              gap-8 
              px-3
            "
          >
            {PricingImageCollection.map((item, index) => (
              <div
                key={index}
                className="relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <Image
                  src={item}
                  alt={title[index]}
                  className="w-full h-auto object-cover hover:scale-105 transition-transform duration-500"
                  placeholder="blur"
                />
              </div>
            ))}
          </div>
        </Container>
      </div>
    </>
  );
};

export default PricingDetails2;
