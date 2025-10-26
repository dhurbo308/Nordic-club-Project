// import Image from "next/image";
// import React from "react";
// import Container from "../../common/Container";
// import SmollTitle from "../../common/SmollTitle";
// import Heading from "../../common/Heading";
// import serviceSpaOne from "@/public/images/serviceOne.png";
// import serviceSpaTwo from "@/public/images/serviceOne.png";
// import serviceSpaThree from "@/public/images/serviceOne.png";

// const SpaService = () => {
//   return (
//     <div className="bg-accent py-20">
//       <Container>
//         <div className="grid lg:grid-cols-2 gap-5">
//           {/* Spa Center */}
//           <div className="bg-white">
//             <Image
//               src={serviceSpaOne}
//               alt="Spa Center"
//               className="w-full h-[300px] object-cover"
//             />
//             <div className="p-6">
//               <SmollTitle
//                 className="uppercase text-gray-500 tracking-widest"
//                 smollText="Experiences"
//               />
//               <Heading
//                 as="h4"
//                 className="text-2xl text-textDark font-gilda mt-2 mb-3"
//                 text="Spa Center"
//               />
//               <p className="text-secondary leading-relaxed mb-2">
//                 Spa Center Inilla Duiman At Elit Finibus Viverra Nec A Lacus
//                 Themo The Drudae Seneicio Misuscipit Non Sagie The Fermen.
//               </p>
//               <p className="text-sm text-gray-500">Daily: 7.00 AM to 9.00 PM</p>
//             </div>
//           </div>

//           {/* Fitness Center */}
//           <div className="bg-white">
//             <Image
//               src={serviceSpaTwo}
//               alt="Fitness Center"
//               className="w-full h-[300px] object-cover"
//             />
//             <div className="p-6">
//               <SmollTitle
//                 className="uppercase text-gray-500 tracking-widest"
//                 smollText="Modern"
//               />
//               <Heading
//                 as="h4"
//                 className="text-2xl text-textDark font-gilda mt-2 mb-3"
//                 text="Fitness Center"
//               />
//               <p className="text-secondary leading-relaxed mb-2">
//                 Fitness Center Duiman At Elit Finibus Viverra Nec A Lacus Themo
//                 Drudae Seneicio Misuscipit Non Sagie The Fermen.
//               </p>
//               <p className="text-sm text-gray-500">Daily: 6.00 AM to 9.00 PM</p>
//             </div>
//           </div>

//           {/* Health Club & Pool */}
//           <div className="bg-white lg:col-span-2 grid lg:grid-cols-2">
//             <Image
//               src={serviceSpaThree}
//               alt="The Health Club & Pool"
//               className="w-full h-[300px] object-cover"
//             />
//             <div className="p-6 bg-[#f7f3ee] flex flex-col justify-center">
//               <SmollTitle
//                 className="uppercase text-gray-500 tracking-widest"
//                 smollText="Experiences"
//               />
//               <Heading
//                 as="h4"
//                 className="text-2xl text-textDark font-gilda mt-2 mb-3"
//                 text="The Health Club & Pool"
//               />
//               <p className="text-secondary leading-relaxed mb-2">
//                 Spa Center Inilla Duiman At Elit Finibus Viverra Nec A Lacus
//                 Themo The Drudae Seneicio Misuscipit Non Sagie The Fermen.
//               </p>
//               <p className="text-sm text-gray-500">Daily: 10.00 AM to 7.00 PM</p>
//             </div>
//           </div>
//         </div>
//       </Container>
//     </div>
//   );
// };

// export default SpaService;

import React from "react";
import Image from "next/image";
import Container from "../../common/Container";
import SmollTitle from "../../common/SmollTitle";
import Heading from "../../common/Heading";
import Peragrap from "../../common/Peragrap";
import spa1 from "@/public/images/serviceTwo.png";
import spa2 from "@/public/images/serviceThree.png";
import spa3 from "@/public/images/serviceFour.png";

const SpaService = () => {
  return (
    <div className="bg-[#f6f2ed] py-20">
      <Container>
        {/* 1️⃣ Spa Center */}
        <div className="grid grid-cols-1 lg:grid-cols-2 bg-white mb-10">
          <div className="w-full h-[350px] relative">
            <Image
              src={spa1}
              alt="Spa Center"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <div className="flex flex-col justify-center px-8 py-10">
            <SmollTitle
              smollText="EXPERIENCES"
              className="text-gray-500 tracking-[0.25em]"
            />
            <Heading
              as="h3"
              className="text-2xl font-gilda text-textDark py-2"
              text="Spa Center"
            />
            <Peragrap
              className="text-secondary leading-relaxed pb-3"
              peraText="Spa Center inilla duiman at elit finibus viverra nec a lacus themo the drudae seneicio misuscipit non sagie the fermentum viverra tristique duru the ivite dianne onen nivami acsestion augue artine."
            />
            <p className="text-sm text-gray-500">Daily: 7.00 AM to 9.00 PM</p>
          </div>
        </div>

        {/* 2️⃣ Fitness Center */}
        <div className="grid grid-cols-1 lg:grid-cols-2 bg-white mb-10">
          <div className="flex flex-col justify-center order-2 lg:order-1 px-8 py-10">
            <SmollTitle
              smollText="MODERN"
              className="text-gray-500 tracking-[0.25em]"
            />
            <Heading
              as="h3"
              className="text-2xl font-gilda text-textDark py-2"
              text="Fitness Center"
            />
            <Peragrap
              className="text-secondary leading-relaxed pb-3"
              peraText="Fitness Center duiman at elit finibus viverra nec a lacus themo the drudae seneicio misuscipit non sagie the fermentum viverra tristique duru the ivite dianne onen nivami acsestion augue artine."
            />
            <p className="text-sm text-gray-500">Daily: 6.00 AM to 9.00 PM</p>
          </div>
          <div className="w-full h-[350px] relative order-1 lg:order-2">
            <Image
              src={spa2}
              alt="Fitness Center"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>

        {/* 3️⃣ The Health Club & Pool */}
        <div className="grid grid-cols-1 lg:grid-cols-2 bg-white">
          <div className="w-full h-[350px] relative">
            <Image
              src={spa3}
              alt="Health Club & Pool"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <div className="flex flex-col justify-center px-8 py-10">
            <SmollTitle
              smollText="EXPERIENCES"
              className="text-gray-500 tracking-[0.25em]"
            />
            <Heading
              as="h3"
              className="text-2xl font-gilda text-textDark py-2"
              text="The Health Club & Pool"
            />
            <Peragrap
              className="text-secondary leading-relaxed pb-3"
              peraText="Spa Center inilla duiman at elit finibus viverra nec a lacus themo the drudae seneicio misuscipit non sagie the fermentum viverra tristique duru the ivite dianne onen nivami acsestion augue artine."
            />
            <p className="text-sm text-gray-500">Daily: 10.00 AM to 7.00 PM</p>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default SpaService;
