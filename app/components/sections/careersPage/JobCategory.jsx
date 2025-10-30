// "use client";
// import React from "react";
// import Link from "next/link";
// import { ArrowUpRight } from "lucide-react";
// import Container from "../../common/Container";
// import Title from "../../common/Title";
// import SmollTitle from "../../common/SmollTitle";
// import Peragrap from "../../common/Peragrap";

// const jobData = [
//   {
//     title: "Senior Executive Assistant",
//     subtitle: "Manager",
//     location: "New York, NY",
//     type: "Full-Time",
//     slug: "senior-executive-assistant",
//   },
//   {
//     title: "Receptionist",
//     subtitle: "Employee",
//     location: "San Francisco, CA",
//     type: "Full-Time",
//     slug: "receptionist",
//   },
//   {
//     title: "Senior Architecture",
//     subtitle: "Employee",
//     location: "New York, NY",
//     type: "Full-Time",
//     slug: "senior-architecture",
//   },
//   {
//     title: "Intern",
//     subtitle: "Intern",
//     location: "San Francisco, CA",
//     type: "Full-Time",
//     slug: "intern",
//   },
// ];

// const JobCategory = () => {
//   return (
//     <section className="bg-white py-20 border-t border-[#c5b8a5]/40">
//       <Container>
//         <div className="space-y-8">
//           {jobData.map((job, index) => (
//             <Link
//               href={`/careers/${job.slug}`}
//               key={index}
//               className="group block border-b border-[#c5b8a5]/40 pb-6 px-4 lg:px-6 rounded-lg transition-all duration-300 hover:bg-[#f7f4ef] hover:-translate-y-1 hover:shadow-md"
//             >
//               {/* Main Row Layout */}
//               <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
//                 {/* Left: Job Title + Subtitle */}
//                 <div className="lg:w-[35%]">
//                   <Title
//                     titleText={job.title}
//                     className="!text-lg lg:!text-xl text-[#3b3b3b] transition-colors duration-300 group-hover:text-black"
//                   />
//                   <Peragrap
//                     peraText={job.subtitle}
//                     className=" text-sm text-[#9b8c75]  mt-1"
//                   />
//                 </div>

//                 {/* Center: Location */}
//                 <div className="lg:w-[30%] text-center">
//                   <SmollTitle
//                     smollText="Location"
//                     className="text-[#9b8c75] text-xs uppercase tracking-wide mb-1"
//                   />
//                   <Peragrap
//                     peraText={job.location}
//                     className="text-[#3b3b3b] text-sm"
//                   />
//                 </div>

//                 {/* Right: Employment Type + Arrow */}
//                 <div className="lg:w-[35%] flex items-center justify-end gap-4">
//                   <div className="text-right">
//                     <SmollTitle
//                       smollText="Employment Type"
//                       className="text-[#9b8c75] text-xs uppercase tracking-tight mb-1"
//                     />
//                     <Peragrap
//                       peraText={job.type}
//                       className="text-[#3b3b3b] text-sm"
//                     />
//                   </div>
//                   <ArrowUpRight className="text-[#9b8c75] w-5 h-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-black" />
//                 </div>
//               </div>
//             </Link>
//           ))}

//           {/* Footer Message */}
//           <Peragrap
//             peraText={
//               <>
//                 Please Submit A Resume And Cover Letter With Compensation History
//                 To{" "}
//                 <a
//                   href="mailto:info@AllLuxuryhotel.com"
//                   className="text-[#9b8c75] underline hover:text-black transition"
//                 >
//                   Info@AllLuxuryhotel.com
//                 </a>
//                 .
//               </>
//             }
//             className="text-center text-[#3b3b3b] text-sm pt-8"
//           />
//         </div>
//       </Container>
//     </section>
//   );
// };

// export default JobCategory;


"use client";
import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Container from "../../common/Container";
import Title from "../../common/Title";
import SmollTitle from "../../common/SmollTitle";
import Peragrap from "../../common/Peragrap";

const jobData = [
  {
    title: "Senior Executive Assistant",
    subtitle: "Manager",
    location: "New York, NY",
    type: "Full-Time",
    slug: "senior-executive-assistant",
  },
  {
    title: "Receptionist",
    subtitle: "Employee",
    location: "San Francisco, CA",
    type: "Full-Time",
    slug: "receptionist",
  },
  {
    title: "Senior Architecture",
    subtitle: "Employee",
    location: "New York, NY",
    type: "Full-Time",
    slug: "senior-architecture",
  },
  {
    title: "Intern",
    subtitle: "Intern",
    location: "San Francisco, CA",
    type: "Full-Time",
    slug: "intern",
  },
];

const JobCategory = () => {
  return (
    <section className="bg-white py-20 border-t border-[#c5b8a5]/40">
      <Container>
        <div className="space-y-8">
          {jobData.map((job, index) => (
            <Link
              href={`/careers/${job.slug}`}
              key={index}
              className="group block border-b border-[#c5b8a5]/40 pb-6 px-4 lg:px-6 rounded-lg transition-all duration-300 hover:bg-[#f7f4ef] hover:-translate-y-1 hover:shadow-md"
            >
              {/* Responsive layout */}
              <div
                className="
                  flex flex-col gap-4
                  md:flex-col md:items-start
                  lg:flex-row lg:items-center lg:justify-between
                "
              >
                {/* Left: Job Title */}
                <div className="w-full lg:w-[35%]">
                  <Title
                    titleText={job.title}
                    className="!text-lg lg:!text-xl text-[#3b3b3b] transition-colors duration-300 group-hover:text-black"
                  />
                  <Peragrap
                    peraText={job.subtitle}
                    className="text-sm text-[#9b8c75] mt-1"
                  />
                </div>

                {/* Middle: Location */}
                <div className="w-full lg:w-[30%]">
                  <SmollTitle
                    smollText="Location"
                    className="text-[#9b8c75] text-xs uppercase tracking-wide mb-1"
                  />
                  <Peragrap
                    peraText={job.location}
                    className="text-[#3b3b3b] text-sm"
                  />
                </div>

                {/* Right: Employment Type */}
                <div className="w-full lg:w-[35%] flex items-center justify-between lg:justify-end gap-4">
                  <div>
                    <SmollTitle
                      smollText="Employment Type"
                      className="text-[#9b8c75] text-xs uppercase tracking-tight mb-1"
                    />
                    <Peragrap
                      peraText={job.type}
                      className="text-[#3b3b3b] text-sm"
                    />
                  </div>
                  <ArrowUpRight className="text-[#9b8c75] w-5 h-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-black" />
                </div>
              </div>
            </Link>
          ))}

          <Peragrap
            peraText={
              <>
                Please Submit A Resume And Cover Letter With Compensation History
                To{" "}
                <a
                  href="mailto:info@AllLuxuryhotel.com"
                  className="text-[#9b8c75] underline hover:text-black transition"
                >
                  Info@AllLuxuryhotel.com
                </a>
                .
              </>
            }
            className="text-center text-[#3b3b3b] text-sm pt-8"
          />
        </div>
      </Container>
    </section>
  );
};

export default JobCategory;
