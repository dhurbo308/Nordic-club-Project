// import React from 'react'
// import Container from '../../common/Container'
// import Title from '../../common/Title'
// import SmollTitle from '../../common/SmollTitle'
// import { FaPlus } from "react-icons/fa6";

// const SpaEtiquette = () => {
//   return (
//     <>
//     <div className="bg-accent py-24 px-3 ">
//         <Container>
//             <div className="">
//                 <SmollTitle className={'text-secondary'} smollText={'F.A.QS'}/>
//                 <Title className={'text-textDark'} titleText={'Spa Etiquette'}/>

//                 <form action="" className='py-5'>
//                     <div className="relative py-2">
//                         <input className='w-full text-sm lg:text-xl bg-white py-4 px-7 focus:outline-0 placeholder:text-sm lg:placeholder:text-xl placeholder:text-textDark placeholder:font-gilda' type="text" placeholder='Arriving at The Spa'/>
//                         <FaPlus className='size-3 lg:size-5 text-primary absolute top-1/2 right-5 -translate-y-1/2'/>
//                     </div>
//                     <div className="relative py-2">
//                         <input className='w-full text-sm lg:text-xl bg-white py-4 px-7 focus:outline-0 placeholder:text-sm lg:placeholder:text-xl placeholder:text-textDark placeholder:font-gilda' type="text" placeholder='Mobile Phones'/>
//                         <FaPlus className='size-3 lg:size-5 text-primary absolute top-1/2 right-5 -translate-y-1/2'/>
//                     </div>
//                     <div className="relative py-2">
//                         <input className='w-full text-sm lg:text-xl bg-white py-4 px-7 focus:outline-0 placeholder:text-sm lg:placeholder:text-xl placeholder:text-textDark placeholder:font-gilda' type="text" placeholder='Valuables'/>
//                         <FaPlus className='size-3 lg:size-5 text-primary absolute top-1/2 right-5 -translate-y-1/2'/>
//                     </div>
//                     <div className="relative py-2">
//                         <input className='w-full text-sm lg:text-xl bg-white py-4 px-7 focus:outline-0 placeholder:text-sm lg:placeholder:text-xl placeholder:text-textDark placeholder:font-gilda' type="text" placeholder='Health Matters'/>
//                         <FaPlus className='size-3 lg:size-5 text-primary absolute top-1/2 right-5 -translate-y-1/2'/>
//                     </div>
//                     <div className="relative py-2">
//                         <input className='w-full text-sm lg:text-xl bg-white py-4 px-7 focus:outline-0 placeholder:text-sm lg:placeholder:text-xl placeholder:text-textDark placeholder:font-gilda' type="text" placeholder='Children'/>
//                         <FaPlus className='size-3 lg:size-5 text-primary absolute top-1/2 right-5 -translate-y-1/2'/>
//                     </div>
//                     <div className="relative py-2">
//                         <input className='w-full text-sm lg:text-xl bg-white py-4 px-7 focus:outline-0 placeholder:text-sm lg:placeholder:text-xl placeholder:text-textDark placeholder:font-gilda' type="text" placeholder='Children'/>
//                         <FaPlus className='size-3 lg:size-5 text-primary absolute top-1/2 right-5 -translate-y-1/2'/>
//                     </div>
//                     <div className="relative py-2">
//                         <input className='w-full text-sm lg:text-xl bg-white py-4 px-7 focus:outline-0 placeholder:text-sm lg:placeholder:text-xl placeholder:text-textDark placeholder:font-gilda' type="text" placeholder='Smoking'/>
//                         <FaPlus className='size-3 lg:size-5 text-primary absolute top-1/2 right-5 -translate-y-1/2'/>
//                     </div>
//                 </form>
//             </div>
//         </Container>
//     </div>
//     </>
//   )
// }

// export default SpaEtiquette

import React from "react";
import Container from "../../common/Container";
import Title from "../../common/Title";
import SmollTitle from "../../common/SmollTitle";
import FaqItem from "./FaqItem"; // import the client-side FAQ item

const SpaEtiquette = () => {
  const faqData = [
    {
      question: "Arriving at The Spa",
      answer: "Please arrive at least 15 minutes prior to your appointment to complete your consultation form."
    },
    {
      question: "Mobile Phones",
      answer: "To maintain a peaceful environment, we kindly ask guests to silence mobile phones within the spa."
    },
    {
      question: "Valuables",
      answer: "We recommend leaving valuable items at home. The spa cannot be held responsible for lost items."
    },
    {
      question: "Health Matters",
      answer: "Please inform our staff of any medical conditions, injuries, or allergies before your treatment."
    },
    {
      question: "Children",
      answer: "Children under 16 are not permitted in the spa unless supervised by an adult."
    },
    {
      question: "Smoking",
      answer: "The spa maintains a strict no-smoking policy for all guests."
    },
  ];

  return (
    <div className="bg-accent py-24 px-3">
      <Container>
        <SmollTitle className="text-secondary" smollText="F.A.QS" />
        <Title className="text-textDark" titleText="Spa Etiquette" />

        <div className="py-5">
          {faqData.map((item, index) => (
            <FaqItem key={index} question={item.question} answer={item.answer} />
          ))}
        </div>
      </Container>
    </div>
  );
};

export default SpaEtiquette;
