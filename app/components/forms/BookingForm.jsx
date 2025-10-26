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

"use client";

import React, { useState } from "react";
import Button from "../common/Button";

const BookingForm = () => {
  const [formData, setFormData] = useState({
    checkIn: "",
    checkOut: "",
    adults: "",
    children: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data:", formData);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="checkIn"
        value={formData.checkIn}
        onChange={handleChange}
        className="w-full mb-3 py-3 px-5 bg-white focus:outline-0 placeholder:text-base placeholder:text-textDark placeholder:font-condensed"
        type="text"
        placeholder="Check in"
      />
      <input
        name="checkOut"
        value={formData.checkOut}
        onChange={handleChange}
        className="w-full mb-3 py-3 px-5 bg-white focus:outline-0 placeholder:text-base placeholder:text-textDark placeholder:font-condensed"
        type="text"
        placeholder="Check out"
      />
      <div className="flex items-center justify-between">
        <input
          name="adults"
          value={formData.adults}
          onChange={handleChange}
          className="w-[130px] lg:w-[165px] py-3 px-5 bg-white focus:outline-0 placeholder:text-base placeholder:text-textDark placeholder:font-condensed"
          type="text"
          placeholder="Adults"
        />
        <input
          name="children"
          value={formData.children}
          onChange={handleChange}
          className="w-[130px] lg:w-[165px] py-3 px-5 bg-white focus:outline-0 placeholder:text-base placeholder:text-textDark placeholder:font-condensed"
          type="text"
          placeholder="Children"
        />
      </div>
      <Button
        type="submit"
        className="w-full py-2 bg-primary mt-6 tracking-widest"
        btnText={"CHECK AVAILABILITY"}
      />
    </form>
  );
};

export default BookingForm;
