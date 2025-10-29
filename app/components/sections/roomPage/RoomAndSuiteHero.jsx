// import React from 'react'
// import Star from '../../common/Star'
// import SmollTitle from '../../common/SmollTitle'
// import Container from '../../common/Container'
// import Title from "../../common/Title";

// const RoomAndSuiteHero = () => {
//   return (
//     <>
//     <div className="py-50 bg-[url('/images/RoomAndSuiteHero.png')] bg-cover bg-center bg-no-repeat " >
//     <Container>
//         <div>
//          <Star className={'flex items-center justify-center pr-270'}/>
//          <SmollTitle className={'text-white py-5'} smollText={'The Cappa Luxuary Hotel'}/>
//          <Title className="text-white" titleText="Room & Suites"/> 
//         </div>
//     </Container>
       
         
//     </div>
//     </>
    
//   )
// }

// export default RoomAndSuiteHero

// import React from "react";
// import Star from "../../common/Star";
// import SmollTitle from "../../common/SmollTitle";
// import Container from "../../common/Container";
// import Title from "../../common/Title";

// const RoomAndSuiteHero = () => {
//   return (
//     <div className="bg-[url('/images/RoomAndSuiteHero.png')] bg-cover bg-center bg-no-repeat py-32 md:py-40 lg:py-52">
//       <Container>
//         <div className="text-center lg:text-left lg:pl-52 xl:pl-64">
//           {/* Star Icon Row */}
//           <Star className="flex justify-center lg:justify-start mb-4" />

//           {/* Subtitle */}
//           <SmollTitle
//             className="text-white text-sm md:text-base lg:text-lg py-2"
//             smollText="The Cappa Luxury Hotel"
//           />

//           {/* Title */}
//           <Title
//             className="text-white text-2xl md:text-4xl lg:text-6xl font-gilda mt-2"
//             titleText="Room & Suites"
//           />
//         </div>
//       </Container>
//     </div>
//   );
// };

// export default RoomAndSuiteHero;

import React from "react";
import Star from "../../common/Star";
import SmollTitle from "../../common/SmollTitle";
import Container from "../../common/Container";
import Title from "../../common/Title";

const RoomAndSuiteHero = () => {
  return (
    <div className="bg-[url('/images/RoomAndSuiteHero.png')] bg-cover bg-center bg-no-repeat py-32 md:py-44 lg:py-56">
      <Container>
        <div
          className="
            flex flex-col
            items-center text-center 
            md:items-start md:text-left
            md:pl-12 lg:pl-24 xl:pl-40
          "
        >
          {/* Stars */}
          <Star className="justify-center md:justify-start mb-4" />

          {/* Small Subtitle */}
          <SmollTitle
            className="text-white text-sm md:text-base tracking-wider mb-2"
            smollText="The Cappa Luxury Hotel"
          />

          {/* Main Title */}
          <Title
            className="text-white text-3xl md:text-5xl lg:text-[46px] leading-snug"
            titleText="Room & Suites"
          />
        </div>
      </Container>
    </div>
  );
};

export default RoomAndSuiteHero;




