// import { Container } from "lucide-react";
// import React from "react";
// import Flex from "../../common/Flex";
// import MapImage from "@/public/images/MapImage.png"
// import Image from "next/image";
// const ContactContent = () =>{
//     const image=[MapImage]
//     const title =["MapImage"]
//     return (
//         <>
//         <div>
//             <Container>
//                 <Flex >
//                     <div className="">

//                     </div>
//                     <div className="">
//                      {/* here create the form */}
//                     </div>
//                 </Flex>
//                 <div className=" ">
//                 {image.map((item,index)=>(
//                     <div key={index} className="w-full lg:w-[32%] relative pt-20 lg:pt-0 ">
//                             <Image className="w-full" src={item} alt={title[index]}/>
//                     </div>
//                     ))} 

//                 </div>
//             </Container>
//         </div>
//         </>
//     )
// }
// export default ContactContent
import React from "react";
import Container from "../../common/Container";
import { IoIosCall, IoIosMail, IoIosPin } from "react-icons/io";
import Image from "next/image";
import MapImage from "@/public/images/MapImage.png";
import Heading from "../../common/Heading";
import Peragrap from "../../common/Peragrap";
import { HiOutlinePhoneArrowDownLeft } from "react-icons/hi2";

const ContactContent = () => {
  return (
    <section className="bg-[#fff] py-16">
      <Container>
        <div className="flex flex-col lg:flex-row justify-between gap-12">
          {/* LEFT SIDE */}
          <div className="lg:w-1/2 space-y-6">
            <Heading className="text-3xl text-textDark font-gilda py-3" text="The Cappa Luxury Hotel" as="h4" />
            <Peragrap
              className="text-secondary pb-5"
              peraText="Hotel Ut Nisl Quam Nestibulum Ac Quam Nec Odio Elementum Sceise
              The Aucan Ligula. Orci Varius Natoque Penatibus Et Magnis Dis
              Parturient Monte Nascete Ridiculus Mus Nellenet Habitant Morbine."
            />
            

            <div className="space-y-6 mt-8">
              {/* Phone */}
              
              <div className="flex item-center">
                <div className="">
                    <HiOutlinePhoneArrowDownLeft className='size-12 text-[#b49374]'/>
                </div>
                <div className="">
                    <Heading className={'text-[15px] text-[#777] font-barlow'} text={'Reservation'} as={'h6'}/>
                    <a href="tel:8551010555" className="block">
                    <Heading className={'text-[27px] text-[#b49374] font-barlow'} text={'855 1010 555'} as={'h4'}/>
                    </a>
                    
                </div>
              </div>
              

              {/* Email */}
              <div className="flex items-start gap-4">
                <IoIosMail className="text-[#b49374] text-3xl" />
                <div>
                  <p className="text-sm font-barlow text-[#777]">Email Info</p>
                  <a href="Info@Luxuryhotel.Com">
                  <p className="text-lg font-barlow text-[#b49374]">
                    Info@Luxuryhotel.Com
                  </p>
                  </a>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-start gap-4">
                <IoIosPin className="text-[#b49374] text-3xl" />
                <div>
                  <p className="text-sm font-barlow text-[#777]">Address</p>
                  <p className="text-sm font-barlow text-[#444] leading-snug">
                    1616 Broadway NY, New York 10001
                    <br />
                    United States Of America
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="lg:w-1/2">
            {/* <h3 className="text-lg font-semibold text-[#222] mb-6">
              Get In Touch
            </h3> */}
            <Heading className="text-3xl text-textDark font-gilda py-3" text=" Get In Touch" as="h4" />
            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Your Name*"
                  className="border-b border-[#ccc] focus:border-[#b49374] outline-none py-2 text-sm w-full placeholder-black text-black font-gilda"
                />
                <input
                  type="email"
                  placeholder="Your Email*"
                  className="border-b border-[#ccc] focus:border-[#b49374] outline-none py-2 text-sm w-full placeholder-black text-black font-gilda"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Your Number*"
                  className="border-b border-[#ccc] focus:border-[#b49374] outline-none py-2 text-sm w-full placeholder-black text-black font-gilda"
                />
                <input
                  type="text"
                  placeholder="Subject*"
                  className="border-b border-[#ccc] focus:border-[#b49374] outline-none py-2 text-sm w-full placeholder-black text-black font-gilda"
                />
              </div>

              <textarea
                placeholder="Message*"
                className="border-b border-[#ccc] focus:border-[#b49374] outline-none py-2 text-sm w-full resize-none placeholder-black text-black font-gilda"
                rows="3"
              ></textarea>

              <button
                type="submit"
                className="bg-[#b49374] text-white px-8 py-3 text-sm  hover:bg-[#a17f60] transition-all duration-300 font-gilda"
              >
                SEND MESSAGE
              </button>
            </form>
          </div>
        </div>
        {/* MAP IMAGE */}
      <div className="mt-15">
        <Image
          src={MapImage}
          alt="Map"
          className="w-full h-[496px] object-cover"
        />
      </div>
      </Container>

    </section>
  );
};

export default ContactContent;

