//Without animation
// import React from "react";
// import Image from "next/image";
// import Container from "../../common/Container";
// import SmollTitle from "../../common/SmollTitle";
// import Heading from "../../common/Heading";
// import Peragrap from "../../common/Peragrap";
// import spa1 from "@/public/images/serviceTwo.png";
// import spa2 from "@/public/images/serviceThree.png";
// import spa3 from "@/public/images/serviceFour.png";

// const SpaService = () => {
//   return (
//     <div className="bg-[#f6f2ed] py-20">
//       <Container>
//         {/* 1 Spa Center */}
//         <div className="grid grid-cols-1 lg:grid-cols-2 bg-white mb-10">
//           <div className="w-full h-[350px] relative">
//             <Image
//               src={spa1}
//               alt="Spa Center"
//               fill
//               className="object-cover"
//               sizes="(max-width: 768px) 100vw, 50vw"
//             />
//           </div>
//           <div className="flex flex-col justify-center px-8 py-10">
//             <SmollTitle
//               smollText="EXPERIENCES"
//               className="text-gray-500 tracking-[0.25em]"
//             />
//             <Heading
//               as="h3"
//               className="text-2xl font-gilda text-textDark py-2"
//               text="Spa Center"
//             />
//             <Peragrap
//               className="text-secondary leading-relaxed pb-3"
//               peraText="Spa Center inilla duiman at elit finibus viverra nec a lacus themo the drudae seneicio misuscipit non sagie the fermentum viverra tristique duru the ivite dianne onen nivami acsestion augue artine."
//             />
//             <p className="text-sm text-gray-500">Daily: 7.00 AM to 9.00 PM</p>
//           </div>
//         </div>

//         {/*  Fitness Center */}
//         <div className="grid grid-cols-1 lg:grid-cols-2 bg-white mb-10">
//           <div className="flex flex-col justify-center order-2 lg:order-1 px-8 py-10">
//             <SmollTitle
//               smollText="MODERN"
//               className="text-gray-500 tracking-[0.25em]"
//             />
//             <Heading
//               as="h3"
//               className="text-2xl font-gilda text-textDark py-2"
//               text="Fitness Center"
//             />
//             <Peragrap
//               className="text-secondary leading-relaxed pb-3"
//               peraText="Fitness Center duiman at elit finibus viverra nec a lacus themo the drudae seneicio misuscipit non sagie the fermentum viverra tristique duru the ivite dianne onen nivami acsestion augue artine."
//             />
//             <p className="text-sm text-gray-500">Daily: 6.00 AM to 9.00 PM</p>
//           </div>
//           <div className="w-full h-[350px] relative order-1 lg:order-2">
//             <Image
//               src={spa2}
//               alt="Fitness Center"
//               fill
//               className="object-cover"
//               sizes="(max-width: 768px) 100vw, 50vw"
//             />
//           </div>
//         </div>

//         {/*  The Health Club & Pool */}
//         <div className="grid grid-cols-1 lg:grid-cols-2 bg-white">
//           <div className="w-full h-[350px] relative">
//             <Image
//               src={spa3}
//               alt="Health Club & Pool"
//               fill
//               className="object-cover"
//               sizes="(max-width: 768px) 100vw, 50vw"
//             />
//           </div>
//           <div className="flex flex-col justify-center px-8 py-10">
//             <SmollTitle
//               smollText="EXPERIENCES"
//               className="text-gray-500 tracking-[0.25em]"
//             />
//             <Heading
//               as="h3"
//               className="text-2xl font-gilda text-textDark py-2"
//               text="The Health Club & Pool"
//             />
//             <Peragrap
//               className="text-secondary leading-relaxed pb-3"
//               peraText="Spa Center inilla duiman at elit finibus viverra nec a lacus themo the drudae seneicio misuscipit non sagie the fermentum viverra tristique duru the ivite dianne onen nivami acsestion augue artine."
//             />
//             <p className="text-sm text-gray-500">Daily: 10.00 AM to 7.00 PM</p>
//           </div>
//         </div>
//       </Container>
//     </div>
//   );
// };

// export default SpaService;

"use client";
import React from "react";
import { motion } from "framer-motion";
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
        {/* 1 Spa Center */}
        <div className="grid grid-cols-1 lg:grid-cols-2 bg-white mb-10 overflow-hidden">
          {/* Image (slides left → right) */}
          <motion.div
            className="w-full h-[350px] relative"
            initial={{ x: -100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <Image
              src={spa1}
              alt="Spa Center"
              fill
              className="object-cover hover:scale-105 transition-transform duration-500"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </motion.div>

          {/* Content (slides right → left) */}
          <motion.div
            className="flex flex-col justify-center px-8 py-10"
            initial={{ x: 100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            viewport={{ once: true }}
          >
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
          </motion.div>
        </div>

        {/* 2 Fitness Center */}
        <div className="grid grid-cols-1 lg:grid-cols-2 bg-white mb-10 overflow-hidden">
          {/* Content first */}
          <motion.div
            className="flex flex-col justify-center order-2 lg:order-1 px-8 py-10"
            initial={{ x: -100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            viewport={{ once: true }}
          >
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
          </motion.div>

          {/* Image second */}
          <motion.div
            className="w-full h-[350px] relative order-1 lg:order-2"
            initial={{ x: 100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <Image
              src={spa2}
              alt="Fitness Center"
              fill
              className="object-cover hover:scale-105 transition-transform duration-500"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </motion.div>
        </div>

        {/* 3 Health Club & Pool */}
        <div className="grid grid-cols-1 lg:grid-cols-2 bg-white overflow-hidden">
          <motion.div
            className="w-full h-[350px] relative"
            initial={{ x: -100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <Image
              src={spa3}
              alt="Health Club & Pool"
              fill
              className="object-cover hover:scale-105 transition-transform duration-500"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </motion.div>

          <motion.div
            className="flex flex-col justify-center px-8 py-10"
            initial={{ x: 100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            viewport={{ once: true }}
          >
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
          </motion.div>
        </div>
      </Container>
    </div>
  );
};

export default SpaService;

