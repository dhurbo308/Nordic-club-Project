// import React from "react";
// import Container from "../../common/Container";
// import teamImage1 from "@/public/images/teamImage1.png"
// import teamImage2 from "@/public/images/teamImage2.png"
// import teamImage3 from "@/public/images/teamImage3.png"
// import teamImage4 from "@/public/images/teamImage4.png"
// import teamImage5 from "@/public/images/teamImage5.png"
// import teamImage6 from "@/public/images/teamImage6.png"
// import Flex from "../../common/Flex";
// import Image from "next/image";
// const TeamMember= ()=>{
//     const imageCollection1 =[teamImage1,teamImage2,teamImage3]
//     const imageCollection2 =[teamImage4,teamImage5,teamImage6]

//     const title1 = [ "teamImage1", "teamImage2","teamImage3" ]
//     const title2 = [ "teamImage4", "teamImage5","teamImage6" ]
//     return (
//         <>
//         <div className="bg-[#F8F5F0] pt-40 pb-15">
//             <Container>
//                 <div className="px-3">
//                     <Flex className={"gap-7"}>
//                       {imageCollection1.map((item, index)=>(
//                         <div className=" w-full lg: w-[28%] relative pt-20 lg:pt-0 ">
//                             <Image className="w-full" src={item} alt={title1[index]}/>
//                         </div>
//                       ))}
//                     </Flex>
//                 </div>

//                 <div className="px-3 mt-8">
//                     <Flex className={"gap-7"}>
//                       {imageCollection2.map((item, index)=>(
//                         <div className=" w-full lg: w-[28%] relative pt-20 lg:pt-0 ">
//                             <Image className="w-full" src={item} alt={title2[index]}/>
//                         </div>
//                       ))}
//                     </Flex>
//                 </div>
//             </Container>
//         </div>
//         </>
//     )
// }
// export default TeamMember

import React from "react";
import Container from "../../common/Container";
import teamImage1 from "@/public/images/teamImage1.png";
import teamImage2 from "@/public/images/teamImage2.png";
import teamImage3 from "@/public/images/teamImage3.png";
import teamImage4 from "@/public/images/teamImage4.png";
import teamImage5 from "@/public/images/teamImage5.png";
import teamImage6 from "@/public/images/teamImage6.png";
import Image from "next/image";

const TeamMember = () => {
  const imageCollection1 = [teamImage1, teamImage2, teamImage3];
  const imageCollection2 = [teamImage4, teamImage5, teamImage6];

  const title1 = ["Team Member 1", "Team Member 2", "Team Member 3"];
  const title2 = ["Team Member 4", "Team Member 5", "Team Member 6"];

  const renderRow = (images, titles) => (
    <div
      className="
        grid grid-cols-1 
        sm:grid-cols-2 
        md:grid-cols-3 
        gap-8 mt-10
      "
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
          {/* Optional name overlay */}
          <div className="absolute bottom-0 left-0 right-0 bg-black/40 text-white text-center py-2 text-sm opacity-0 hover:opacity-100 transition-opacity duration-300">
            {titles[index]}
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="bg-[#F8F5F0] py-20">
      <Container>
        {/* First Row */}
        {renderRow(imageCollection1, title1)}

        {/* Second Row */}
        {renderRow(imageCollection2, title2)}
      </Container>
    </div>
  );
};

export default TeamMember;
