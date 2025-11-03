// "use client";

// import React, { useState } from "react";
// import DatePicker from "react-datepicker";
// import "react-datepicker/dist/react-datepicker.css";
// import Button from "../common/Button";
// import SmollTitle from "../common/SmollTitle";
// import Heading from "../common/Heading";

// const BookingForm = () => {
//   const [formData, setFormData] = useState({
//     checkIn: null,
//     checkOut: null,
//     adults: "1",
//     children: "",
//   });

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log("Form Data:", formData);
//   };

//   return (
//     <div className="w-full flex justify-center lg:mr-80 mt-10 lg:mt-0 relative">
//       {/* Outer wrapper — responsive position */}
//       <div
//         className="
//           bg-[#f6f2ed] 
//           shadow-lg 
//           w-full 
//           max-w-[400px] 
//           p-6 
//           rounded-lg
//           lg:absolute lg:right-[-420px] lg:top-[7px]
//         "
//       >
//         <SmollTitle className="text-[#AB8A62]" smollText="ROOMS & SUITES" />
//         <Heading
//           className="text-2xl lg:text-3xl pb-3 text-textDark font-gilda"
//           text="Hotel Booking Form"
//           as="h4"
//         />

//         <form onSubmit={handleSubmit} className="flex flex-col gap-3">
//           {/* Check In */}
//           <div className="relative">
//             <DatePicker
//               selected={formData.checkIn}
//               onChange={(date) => setFormData({ ...formData, checkIn: date })}
//               placeholderText="Check in"
//               dateFormat="dd/MM/yyyy"
//               minDate={new Date()}
//               className="w-[305] lg:w-[282px] py-3 px-5 bg-white text-base text-textDark font-condensed focus:outline-0"
//             />
//           </div>

//           {/* Check Out */}
//           <div className="relative">
//             <DatePicker
//               selected={formData.checkOut}
//               onChange={(date) => setFormData({ ...formData, checkOut: date })}
//               placeholderText="Check out"
//               dateFormat="dd/MM/yyyy"
//               minDate={formData.checkIn || new Date()}
//               className=" w-[305] lg:w-[282px] py-3 px-5 bg-white text-base text-textDark font-condensed focus:outline-0"
//             />
//           </div>

//           {/* Adults & Children Dropdowns */}
//           <div className="flex flex-col sm:flex-row gap-3 justify-between">
//             <select
//               name="adults"
//               value={formData.adults}
//               onChange={(e) =>
//                 setFormData({ ...formData, adults: e.target.value })
//               }
//               className="w-full sm:w-1/2 py-3 px-5 bg-white focus:outline-0 text-base text-textDark font-condensed"
//             >
//               {[...Array(4)].map((_, i) => (
//                 <option key={i + 1} value={i + 1}>
//                   {i + 1} {i + 1 === 1 ? "Adult" : "Adults"}
//                 </option>
//               ))}
//             </select>

//             <select
//               name="children"
//               value={formData.children}
//               onChange={(e) =>
//                 setFormData({ ...formData, children: e.target.value })
//               }
//               className="w-full sm:w-1/2 py-3 px-5 bg-white focus:outline-0 text-base text-textDark font-condensed"
//             >
//               <option value="">Children</option>
//               {[...Array(4)].map((_, i) => (
//                 <option key={i} value={i}>
//                   {i} {i === 1 ? "Child" : "Children"}
//                 </option>
//               ))}
//             </select>
//           </div>

//           {/* Submit Button */}
//           <Button
//             type="submit"
//             className="w-full py-3 bg-primary mt-3 tracking-widest"
//             btnText="CHECK AVAILABILITY"
//           />
//         </form>
//       </div>
//     </div>
//   );
// };

// export default BookingForm;
//Without change the color of dropdown
// "use client";
// import React, { useState } from "react";
// import DatePicker from "react-datepicker";
// import "react-datepicker/dist/react-datepicker.css";
// import Button from "../common/Button";
// import SmollTitle from "../common/SmollTitle";
// import Heading from "../common/Heading";

// const BookingForm = ({ variant = "contact" }) => {
//   const [formData, setFormData] = useState({
//     checkIn: null,
//     checkOut: null,
//     adults: "1",
//     children: "",
//   });

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log("Form Data:", formData);
//   };

//   // Different layout styles for each usage
//   const wrapperClasses =
//     variant === "contact"
//       ? "w-full flex justify-center lg:mr-80 mt-10 lg:mt-0 relative"
//       : "w-full flex justify-center lg:mt-100 "; // adjusted for restaurant page

//   const formBoxClasses =
//     variant === "contact"
//       ? "bg-[#f6f2ed] shadow-lg w-full max-w-[400px] p-6 rounded-lg lg:absolute  lg:top-[7px]"
//       : "bg-[#f6f2ed] shadow-lg w-full max-w-[400px] p-6 rounded-lg"; // centered

//   return (
//     <div className={wrapperClasses}>
//       <div className={formBoxClasses}>
//         <SmollTitle className="text-[#AB8A62]" smollText="ROOMS & SUITES" />
//         <Heading
//           className="text-2xl lg:text-3xl pb-3 text-textDark font-gilda"
//           text="Hotel Booking Form"
//           as="h4"
//         />

//         <form onSubmit={handleSubmit} className="flex flex-col gap-3">
//           <div className="relative">
//             <DatePicker
//               selected={formData.checkIn}
//               onChange={(date) => setFormData({ ...formData, checkIn: date })}
//               placeholderText="Check in"
//               dateFormat="dd/MM/yyyy"
//               minDate={new Date()}
//               className="w-full py-3 px-5 bg-white text-base text-textDark font-condensed focus:outline-0"
//             />
//           </div>

//           <div className="relative">
//             <DatePicker
//               selected={formData.checkOut}
//               onChange={(date) => setFormData({ ...formData, checkOut: date })}
//               placeholderText="Check out"
//               dateFormat="dd/MM/yyyy"
//               minDate={formData.checkIn || new Date()}
//               className="w-full py-3 px-5 bg-white text-base text-textDark font-condensed focus:outline-0"
//             />
//           </div>

//           <div className="flex flex-col sm:flex-row gap-3 justify-between">
//             <select
//               name="adults"
//               value={formData.adults}
//               onChange={(e) =>
//                 setFormData({ ...formData, adults: e.target.value })
//               }
//               className="w-full sm:w-1/2 py-3 px-5 bg-white focus:outline-0 text-base text-textDark font-condensed"
//             >
//               {[...Array(4)].map((_, i) => (
//                 <option key={i + 1} value={i + 1}>
//                   {i + 1} {i + 1 === 1 ? "Adult" : "Adults"}
//                 </option>
//               ))}
//             </select>

//             <select
//               name="children"
//               value={formData.children}
//               onChange={(e) =>
//                 setFormData({ ...formData, children: e.target.value })
//               }
//               className="w-full sm:w-1/2 py-3 px-5 bg-white focus:outline-0 text-base text-textDark font-condensed "
//             >
//               <option value="">Children</option>
//               {[...Array(4)].map((_, i) => (
//                 <option key={i} value={i}>
//                   {i} {i === 1 ? "Child" : "Children"}
//                 </option>
//               ))}
//             </select>
//           </div>

//           <Button
//             type="submit"
//             className="w-full py-3 bg-primary mt-3 tracking-widest"
//             btnText="CHECK AVAILABILITY"
//           />
//         </form>
//       </div>
//     </div>
//   );
// };

// export default BookingForm;

//Final BookingForm without calender image
"use client";
import React, { useState, Fragment } from "react";
import { Listbox, Transition } from "@headlessui/react";
import { ChevronUpDownIcon, CheckIcon } from "@heroicons/react/24/outline";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import Button from "../common/Button";
import SmollTitle from "../common/SmollTitle";
import Heading from "../common/Heading";
import { IoIosCalendar } from "react-icons/io";

const adultsOptions = ["1Adult", "2Adults", "3Adults", "4Adults"];
const childrenOptions = ["Children", "1 Child", "2 Children", "3 Children"];

const BookingForm = ({ variant = "contact" }) => {
  const [formData, setFormData] = useState({
    checkIn: null,
    checkOut: null,
    adults: adultsOptions[0],
    children: childrenOptions[0],
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data:", formData);
  };

  const wrapperClasses =
    variant === "contact"
      ? "w-full flex justify-center lg:mr-80 mt-10 lg:mt-0 relative"
      : "w-full flex justify-center lg:mt-100 ";

  const formBoxClasses =
    variant === "contact"
      ? "bg-[#f6f2ed] shadow-lg w-full max-w-[400px] p-6  lg:absolute lg:top-[7px]"
      : "bg-[#f6f2ed] shadow-lg w-full max-w-[400px] p-6 ";

  return (
    <div className={wrapperClasses}>
      <div className={formBoxClasses}>
        <SmollTitle className="text-[#AB8A62]" smollText="ROOMS & SUITES" />
        <Heading
          className="text-2xl lg:text-3xl pb-3 text-textDark font-gilda"
          text="Hotel Booking Form"
          as="h4"
        />

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          {/* Date Pickers */}
          <div className="relative bg-white w-full  lg:w-full flex flex-row justify-between item-center">
            <DatePicker
              selected={formData.checkIn}
              onChange={(date) => setFormData({ ...formData, checkIn: date })}
              placeholderText="Check in"
              dateFormat="dd/MM/yyyy"
              minDate={new Date()}
              className="w-full py-3 px-5 bg-white text-base text-textDark font-condensed focus:outline-0"
              
            />
            <IoIosCalendar className="text-primary mt-4 mr-4"/>
          </div>
          

          <div className="relative bg-white w-full  lg:w-full flex flex-row justify-between item-center">
            <DatePicker
              selected={formData.checkOut}
              onChange={(date) => setFormData({ ...formData, checkOut: date })}
              placeholderText="Check out"
              dateFormat="dd/MM/yyyy"
              minDate={formData.checkIn || new Date()}
              className="w-full py-3 px-5 bg-white text-base text-textDark font-condensed focus:outline-0"
            />
            <IoIosCalendar className="text-primary mt-4 mr-4"/>
          </div>

          {/* --- Custom Dropdowns --- */}
          <div className="flex flex-col sm:flex-row gap-3 justify-between">
            {/* Adults Dropdown */}
            <Listbox
              value={formData.adults}
              onChange={(value) => setFormData({ ...formData, adults: value })}
            >
              <div className="relative w-full sm:w-1/2">
                <Listbox.Button className="relative w-full py-3 px-5 text-left bg-white cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#AB8A62] flex justify-between items-center">
                  <span className="block text-textDark">{formData.adults}</span>
                  <ChevronUpDownIcon className="w-5 h-5 text-gray-500" />
                </Listbox.Button>

                <Transition
                  as={Fragment}
                  leave="transition ease-in duration-100"
                  leaveFrom="opacity-100"
                  leaveTo="opacity-0"
                >
                  <Listbox.Options className="absolute mt-1 w-full bg-[#f6f2ed] rounded-md shadow-lg z-10 overflow-hidden">
                    {adultsOptions.map((option) => (
                      <Listbox.Option
                        key={option}
                        value={option}
                        className={({ active }) =>
                          `cursor-pointer select-none py-2 px-5 text-textDark ${
                            active ? "bg-[#AB8A62] text-white" : ""
                          }`
                        }
                      >
                        {({ selected }) => (
                          <span
                            className={`block truncate ${
                              selected ? "font-semibold" : "font-normal"
                            }`}
                          >
                            {option}
                          </span>
                        )}
                      </Listbox.Option>
                    ))}
                  </Listbox.Options>
                </Transition>
              </div>
            </Listbox>

            {/* Children Dropdown */}
            <Listbox
              value={formData.children}
              onChange={(value) => setFormData({ ...formData, children: value })}
            >
              <div className="relative w-full sm:w-1/2">
                <Listbox.Button className="relative w-full py-3 px-5 text-left bg-white cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#AB8A62] flex justify-between items-center">
                  <span className="block text-textDark">
                    {formData.children}
                  </span>
                  <ChevronUpDownIcon className="w-5 h-5 text-gray-500" />
                </Listbox.Button>

                <Transition
                  as={Fragment}
                  leave="transition ease-in duration-100"
                  leaveFrom="opacity-100"
                  leaveTo="opacity-0"
                >
                  <Listbox.Options className="absolute mt-1 w-full bg-[#f6f2ed] rounded-md shadow-lg z-10 overflow-hidden">
                    {childrenOptions.map((option) => (
                      <Listbox.Option
                        key={option}
                        value={option}
                        className={({ active }) =>
                          `cursor-pointer select-none py-2 px-5 text-textDark ${
                            active ? "bg-[#AB8A62] text-white" : ""
                          }`
                        }
                      >
                        {({ selected }) => (
                          <span
                            className={`block truncate ${
                              selected ? "font-semibold" : "font-normal"
                            }`}
                          >
                            {option}
                          </span>
                        )}
                      </Listbox.Option>
                    ))}
                  </Listbox.Options>
                </Transition>
              </div>
            </Listbox>
          </div>

          <Button
            type="submit"
            className="w-full py-3 bg-primary mt-3 tracking-widest hover:bg-black/90 duration-100"
            btnText="CHECK AVAILABILITY"
          />
        </form>
      </div>
    </div>
  );
};

export default BookingForm;



