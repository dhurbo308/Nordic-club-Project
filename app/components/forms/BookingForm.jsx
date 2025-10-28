// "use client"; // required for input typing & form interactivity

// import React, { useState } from "react";
// import Button from "../common/Button";

// export default function BookingForm() {
//   const [form, setForm] = useState({
//     checkIn: "",
//     checkOut: "",
//     adults: "",
//     children: "",
//   });

//   // handle typing
//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   // handle submit (server action optional)
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     // You can replace this with a server action or API route
//     console.log("Form submitted:", form);
//     alert("Form submitted successfully!");
//   };

//   return (
//     <form onSubmit={handleSubmit}>
//       <input
//         name="checkIn"
//         value={form.checkIn}
//         onChange={handleChange}
//         className="w-full mb-3 py-3 px-5 bg-white focus:outline-0 placeholder:text-base placeholder:text-textDark placeholder:font-condensed"
//         type="text"
//         placeholder="Check in"
//       />
//       <input
//         name="checkOut"
//         value={form.checkOut}
//         onChange={handleChange}
//         className="w-full mb-3 py-3 px-5 bg-white focus:outline-0 placeholder:text-base placeholder:text-textDark placeholder:font-condensed"
//         type="text"
//         placeholder="Check out"
//       />
//       <div className="flex items-center justify-between">
//         <input
//           name="adults"
//           value={form.adults}
//           onChange={handleChange}
//           className="w-[130px] lg:w-[165px] py-3 px-5 bg-white focus:outline-0 placeholder:text-base placeholder:text-textDark placeholder:font-condensed"
//           type="number"
//           placeholder="Adults"
//         />
//         <input
//           name="children"
//           value={form.children}
//           onChange={handleChange}
//           className="w-[130px] lg:w-[165px] py-3 px-5 bg-white focus:outline-0 placeholder:text-base placeholder:text-textDark placeholder:font-condensed"
//           type="number"
//           placeholder="Children"
//         />
//       </div>
//       <Button
//         type="submit"
//         className={
//           "w-full py-2 bg-primary mt-6 tracking-widest text-white cursor-pointer"
//         }
//         btnText={"CHECK AVAILABILITY"}
//       />
//     </form>
//   );
// }

// "use client"; 

// import React, { useState } from "react";
// import Button from "../common/Button";



// const BookingForm = () => {
//   const [formData, setFormData] = useState({checkOut:"",checkIn:"",adults:"",children:""});

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log("Form Data:", formData);
//   };

//   return (
//     <form onSubmit={handleSubmit}>
//       <input
//         name="checkIn"
//         //value={formData.text}
//         onChange={(e)=>handleChange(e)}
//         className="w-full mb-3 py-3 px-5 bg-white focus:outline-0 placeholder:text-base placeholder:text-textDark placeholder:font-condensed"
//         type="text"
//         placeholder="Check in"
//       />
//       <input
//         name="checkOut"
//         //value={formData.text}
//         onChange={(e)=>handleChange(e)}
//         className="w-full mb-3 py-3 px-5 bg-white focus:outline-0 placeholder:text-base placeholder:text-textDark placeholder:font-condensed"
//         type="text"
//         placeholder="Check out"
//       />
//       <div className="flex items-center justify-between">
//         <input
//           name="adults"
//           //value={formData.adults}
//           onChange={(e)=>handleChange(e)}
//           className="w-[130px] lg:w-[165px] py-3 px-5 bg-white focus:outline-0 placeholder:text-base placeholder:text-textDark placeholder:font-condensed"
//           type="text"
//           placeholder="Adults"
//         />
//         <input
//           name="children"
//          // value={formData.children}
//           onChange={(e)=>handleChange(e)}
//           className="w-[130px] lg:w-[165px] py-3 px-5 bg-white focus:outline-0 placeholder:text-base placeholder:text-textDark placeholder:font-condensed"
//           type="text"
//           placeholder="Children"
//         />
//       </div>
//       <Button
//         type="submit"
//         className="w-full py-2 bg-primary mt-6 tracking-widest"
//         btnText={"CHECK AVAILABILITY"}
//       />
//     </form>
//   );
// };

// export default BookingForm;

// "use client";

// import React, { useState } from "react";
// import Button from "../common/Button";

// const BookingForm = () => {
//   const [formData, setFormData] = useState({
//     checkIn: "",
//     checkOut: "",
//     adults: "",
//     children: "",
//   });

//   // Handle input changes
//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   // Handle form submit
//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log("Form Data:", formData);
//   };

//   return (
//     <form onSubmit={handleSubmit} className="space-y-3">
//       {/* Check In */}
//       <input
//         name="checkIn"
//         value={formData.checkIn}
//         onChange={handleChange}
//         className="w-full mb-3 py-3 px-5 bg-white focus:outline-none placeholder:text-base placeholder:text-textDark placeholder:font-condensed"
//         type="text"
//         placeholder="Check in"
//       />

//       {/* Check Out */}
//       <input
//         name="checkOut"
//         value={formData.checkOut}
//         onChange={handleChange}
//         className="w-full mb-3 py-3 px-5 bg-white focus:outline-none placeholder:text-base placeholder:text-textDark placeholder:font-condensed"
//         type="text"
//         placeholder="Check out"
//       />

//       {/* Adults + Children */}
//       <div className="flex items-center justify-between">
//         <input
//           name="adults"
//           value={formData.adults}
//           onChange={handleChange}
//           className="w-[130px] lg:w-[165px] py-3 px-5 bg-white focus:outline-none placeholder:text-base placeholder:text-textDark placeholder:font-condensed"
//           type="text"
//           placeholder="Adults"
//         />
//         <input
//           name="children"
//           value={formData.children}
//           onChange={handleChange}
//           className="w-[130px] lg:w-[165px] py-3 px-5 bg-white focus:outline-none placeholder:text-base placeholder:text-textDark placeholder:font-condensed"
//           type="text"
//           placeholder="Children"
//         />
//       </div>

//       {/* Submit Button */}
//       <Button
//         type="submit"
//         className="w-full py-3 bg-primary text-white mt-6 tracking-widest hover:bg-opacity-90 transition"
//         btnText="CHECK AVAILABILITY"
//       />
//     </form>
//   );
// };

// export default BookingForm;
//recent
// "use client";

// import React, { useState } from "react";
// import Button from "../common/Button";

// const BookingForm = () => {
//   const [formData, setFormData] = useState({
//     checkIn: "",
//     checkOut: "",
//     adults: "",
//     children: "",
//   });

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log("Form Data:", formData);
//   };

//   return (
//     <form onSubmit={handleSubmit}>
//       <input
//         name="checkIn"
//         value={formData.checkIn}
//         onChange={handleChange}
//         className="w-full mb-3 py-3 px-5 bg-white focus:outline-0 placeholder:text-base placeholder:text-textDark placeholder:font-condensed"
//         type="text"
//         placeholder="Check in"
//       />
//       <input
//         name="checkOut"
//         value={formData.checkOut}
//         onChange={handleChange}
//         className="w-full mb-3 py-3 px-5 bg-white focus:outline-0 placeholder:text-base placeholder:text-textDark placeholder:font-condensed"
//         type="text"
//         placeholder="Check out"
//       />
//       <div className="flex items-center justify-between">
//         <input
//           name="adults"
//           value={formData.adults}
//           onChange={handleChange}
//           className="w-[130px] lg:w-[165px] py-3 px-5 bg-white focus:outline-0 placeholder:text-base placeholder:text-textDark placeholder:font-condensed"
//           type="text"
//           placeholder="Adults"
//         />
//         <input
//           name="children"
//           value={formData.children}
//           onChange={handleChange}
//           className="w-[130px] lg:w-[165px] py-3 px-5 bg-white focus:outline-0 placeholder:text-base placeholder:text-textDark placeholder:font-condensed"
//           type="text"
//           placeholder="Children"
//         />
//       </div>
//       <Button
//         type="submit"
//         className="w-full py-2 bg-primary mt-6 tracking-widest"
//         btnText={"CHECK AVAILABILITY"}
//       />
//     </form>
//   );
// };

// export default BookingForm;

// "use client";

// import React, { useState } from "react";
// import Button from "../common/Button";

// const BookingForm = () => {
//   const [formData, setFormData] = useState({
//     checkIn: "",
//     checkOut: "",
//     adults: "",
//     children: "",
//   });

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log("Form Data:", formData);
//   };

//   return (
//     <form onSubmit={handleSubmit}>
//       {/* Check In */}
//       <input
//         name="checkIn"
//         value={formData.checkIn}
//         onChange={handleChange}
//         className="w-full mb-3 py-3 px-5 bg-white focus:outline-0 placeholder:text-base placeholder:text-textDark placeholder:font-condensed"
//         type="date"
//         placeholder="Check in"
//       />

//       {/* Check Out */}
//       <input
//         name="checkOut"
//         value={formData.checkOut}
//         onChange={handleChange}
//         className="w-full mb-3 py-3 px-5 bg-white focus:outline-0 placeholder:text-base placeholder:text-textDark placeholder:font-condensed"
//         type="date"
//         placeholder="Check out"
//       />

//       <div className="flex items-center justify-between">
//         {/* Adults Dropdown */}
//         <select
//           name="adults"
//           value={formData.adults}
//           onChange={handleChange}
//           className="w-[130px] lg:w-[165px] py-3 px-5 bg-white focus:outline-0 text-base text-textDark font-condensed"
//         >
//           <option value="">Adults</option>
//           {[...Array(4)].map((_, i) => (
//             <option key={i + 1} value={i + 1}>
//               {i + 1} {i + 1 === 1 ? "Adult" : "Adults"}
//             </option>
//           ))}
//         </select>

//         {/* Children Dropdown */}
//         <select
//           name="children"
//           value={formData.children}
//           onChange={handleChange}
//           className="w-[130px] lg:w-[165px] py-3 px-5 bg-white focus:outline-0 text-base text-textDark font-condensed"
//         >
//           <option value="">Children</option>
//           {[...Array(4)].map((_, i) => (
//             <option key={i} value={i}>
//               {i} {i === 1 ? "Child" : "Children"}
//             </option>
//           ))}
//         </select>
//       </div>

//       <Button
//         type="submit"
//         className="w-full py-2 bg-primary mt-6 tracking-widest"
//         btnText="CHECK AVAILABILITY"
//       />
//     </form>
//   );
// };

// export default BookingForm;

// "use client";

// import React, { useState } from "react";
// import Button from "../common/Button";

// const BookingForm = () => {
//   const [formData, setFormData] = useState({
//     checkIn: "",
//     checkOut: "",
//     adults: "1", 
//     children: "",
//   });

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log("Form Data:", formData);
//   };

//   return (
//     <form onSubmit={handleSubmit}>
//       {/* Check In */}
//       <input
//         name="checkIn"
//         value={formData.checkIn}
//         onChange={handleChange}
//         className="w-full mb-3 py-3 px-5 bg-white focus:outline-0 placeholder:text-base placeholder:text-textDark placeholder:font-condensed"
//         type="date"
//         placeholder="Check in"
//       />

//       {/* Check Out */}
//       <input
//         name="checkOut"
//         value={formData.checkOut}
//         onChange={handleChange}
//         className="w-full mb-3 py-3 px-5 bg-white focus:outline-0 placeholder:text-base placeholder:text-textDark placeholder:font-condensed"
//         type="date"
//         placeholder="Check out"
//       />

//       <div className="flex items-center justify-between">
//         {/* Adults Dropdown (default 1 Adult) */}
//         <select
//           name="adults"
//           value={formData.adults}
//           onChange={handleChange}
//           className="w-[130px] lg:w-[165px] py-3 px-5 bg-white focus:outline-0 text-base text-textDark font-condensed"
//         >
//           {[...Array(4)].map((_, i) => (
//             <option key={i + 1} value={i + 1}>
//               {i + 1} {i + 1 === 1 ? "Adult" : "Adults"}
//             </option>
//           ))}
//         </select>

//         {/* Children Dropdown */}
//         <select
//           name="children"
//           value={formData.children}
//           onChange={handleChange}
//           className="w-[130px] lg:w-[165px] py-3 px-5 bg-white focus:outline-0 text-base text-textDark font-condensed"
//         >
//           <option value="">Children</option>
//           {[...Array(4)].map((_, i) => (
//             <option key={i} value={i}>
//               {i} {i === 1 ? "Child" : "Children"}
//             </option>
//           ))}
//         </select>
//       </div>

//       <Button
//         type="submit"
//         className="w-full py-2 bg-primary mt-6 tracking-widest"
//         btnText="CHECK AVAILABILITY"
//       />
//     </form>
//   );
// };

// export default BookingForm;
//overlay
// "use client";

// import React, { useState } from "react";
// import Button from "../common/Button";

// const BookingForm = () => {
//   const [formData, setFormData] = useState({
//     checkIn: "",
//     checkOut: "",
//     adults: "1",
//     children: "",
//   });

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log("Form Data:", formData);
//   };

//   return (
//     <form onSubmit={handleSubmit}>
//       {/* Check In */}
//       <div className="relative mb-3">
//         <input
//           name="checkIn"
//           value={formData.checkIn}
//           onChange={handleChange}
//           type="date"
//           className={`w-full py-3 px-5 bg-white focus:outline-0 text-base text-textDark font-condensed ${
//             !formData.checkIn ? "text-gray-400" : "text-black"
//           }`}
//         />
//         {!formData.checkIn && (
//           <span className="absolute left-5 top-3 text-gray-400 pointer-events-none">
//             Check in
//           </span>
//         )}
//       </div>

//       {/* Check Out */}
//       <div className="relative mb-3">
//         <input
//           name="checkOut"
//           value={formData.checkOut}
//           onChange={handleChange}
//           type="date"
//           className={`w-full py-3 px-5 bg-white focus:outline-0 text-base text-textDark font-condensed ${
//             !formData.checkOut ? "text-gray-400" : "text-black"
//           }`}
//         />
//         {!formData.checkOut && (
//           <span className="absolute left-5 top-3 text-gray-400 pointer-events-none">
//             Check out
//           </span>
//         )}
//       </div>

//       <div className="flex items-center justify-between">
//         {/* Adults Dropdown */}
//         <select
//           name="adults"
//           value={formData.adults}
//           onChange={handleChange}
//           className="w-[130px] lg:w-[165px] py-3 px-5 bg-white focus:outline-0 text-base text-textDark font-condensed"
//         >
//           {[...Array(10)].map((_, i) => (
//             <option key={i + 1} value={i + 1}>
//               {i + 1} {i + 1 === 1 ? "Adult" : "Adults"}
//             </option>
//           ))}
//         </select>

//         {/* Children Dropdown */}
//         <select
//           name="children"
//           value={formData.children}
//           onChange={handleChange}
//           className="w-[130px] lg:w-[165px] py-3 px-5 bg-white focus:outline-0 text-base text-textDark font-condensed"
//         >
//           <option value="">Children</option>
//           {[...Array(10)].map((_, i) => (
//             <option key={i} value={i}>
//               {i} {i === 1 ? "Child" : "Children"}
//             </option>
//           ))}
//         </select>
//       </div>

//       <Button
//         type="submit"
//         className="w-full py-2 bg-primary mt-6 tracking-widest"
//         btnText="CHECK AVAILABILITY"
//       />
//     </form>
//   );
// };

// export default BookingForm;

"use client";

import React, { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import Button from "../common/Button";
import SmollTitle from "../common/SmollTitle";
import Heading from "../common/Heading";

const BookingForm = () => {
  const [formData, setFormData] = useState({
    checkIn: null,
    checkOut: null,
    adults: "1",
    children: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data:", formData);
  };

  return (
     <div className="">
          
        <div className=" py-7 px-5 lg:w-[400px] absolute -bottom-0  right-100">
          
          
         <div className="absolute lg:right-[-420px] lg:top-[7px] bg-[#f6f2ed] shadow-lg w-full max-w-[400px] p-6">
              <SmollTitle className="text-[#AB8A62]" smollText="ROOMS & SUITES" />
              <Heading
                className="text-2xl lg:text-3xl pb-3 text-textDark font-gilda"
                text="Hotel Booking Form"
                as="h4"
              />
            <form onSubmit={handleSubmit}>
            {/* Check In */}
            <div className="relative mb-3">
              <DatePicker
                selected={formData.checkIn}
                onChange={(date) => setFormData({ ...formData, checkIn: date })}
                placeholderText="Check in"
                dateFormat="dd/MM/yyyy"
                minDate={new Date()} // prevent past dates
                className="w-[300px] lg:w-[350px] py-3 px-5 bg-white text-base text-textDark font-condensed focus:outline-0"
              />
            </div>

            {/* Check Out */}
            <div className="relative mb-3">
              <DatePicker
                selected={formData.checkOut}
                onChange={(date) => setFormData({ ...formData, checkOut: date })}
                placeholderText="Check out"
                dateFormat="dd/MM/yyyy"
                minDate={formData.checkIn || new Date()} // can't pick before check-in
                className="w-[300px] lg:w-[350px] py-3 px-5 bg-white text-base text-textDark font-condensed focus:outline-0"
              />
            </div>

            <div className="flex items-center justify-between">
              {/* Adults Dropdown */}
              <select
                name="adults"
                value={formData.adults}
                onChange={(e) =>
                  setFormData({ ...formData, adults: e.target.value })
                }
                className="w-[130px] lg:w-[165px] py-3 px-5 bg-white focus:outline-0 text-base text-textDark font-condensed"
              >
                {[...Array(4)].map((_, i) => (
                  <option key={i + 1} value={i + 1}>
                    {i + 1} {i + 1 === 1 ? "Adult" : "Adults"}
                  </option>
                ))}
              </select>

              {/* Children Dropdown */}
              <select
                name="children"
                value={formData.children}
                onChange={(e) =>
                  setFormData({ ...formData, children: e.target.value })
                }
                className="w-[130px] lg:w-[165px] py-3 px-5 bg-white focus:outline-0 text-base text-textDark font-condensed"
              >
                <option value="">Children</option>
                {[...Array(4)].map((_, i) => (
                  <option key={i} value={i}>
                    {i} {i === 1 ? "Child" : "Children"}
                  </option>
                ))}
              </select>
            </div>

            <Button
              type="submit"
              className="w-full py-2 bg-primary mt-6 tracking-widest"
              btnText="CHECK AVAILABILITY"
            />
          </form>
              
          </div>
          
        </div>
        </div> 
    
  );
};

export default BookingForm;

