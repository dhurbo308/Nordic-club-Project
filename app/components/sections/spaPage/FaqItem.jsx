"use client";

import React, { useState } from "react";
import { FaPlus, FaMinus } from "react-icons/fa6";

const FaqItem = ({ question, answer }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative py-2">
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left bg-white py-4 px-7 focus:outline-none rounded-md flex justify-between items-center"
      >
        <span className="text-sm lg:text-xl text-textDark font-gilda">
          {question}
        </span>
        {open ? (
          <FaMinus className="size-3 lg:size-5 text-primary" />
        ) : (
          <FaPlus className="size-3 lg:size-5 text-primary" />
        )}
      </button>

      {open && (
        <div className="bg-white px-7 pb-4">
          <p className="text-sm text-secondary mt-2">{answer}</p>
        </div>
      )}
      {/* When need user input means give acces user to type something*/}
      {/* {open && (
        <div className="bg-white px-7 pb-4">
            <input
            type="text"
            placeholder="Type your response..."
            className="w-full mt-2 py-2 px-3 border border-gray-300 rounded focus:outline-primary"
            />
        </div>
        )} */}

    </div>
  );
};

export default FaqItem;
