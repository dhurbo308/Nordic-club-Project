"use client";
import React, { useState, useEffect, useRef } from "react";
import Container from "../common/Container";
import Heading from "../common/Heading";
import Button from "../common/Button";
import Flex from "../common/Flex";
import Image from "next/image";
import calender from "@/public/images/calender.png";
import { BsChevronDown } from "react-icons/bs";
import Star from "../common/Star";
import SmollTitle from "../common/SmollTitle";
import Link from "next/link";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import ExtraBookingForm from "../forms/ExtraBookingForm";

const HomeHero = () => {
  const [checkIn, setCheckIn] = useState(null);
  const [checkOut, setCheckOut] = useState(null);
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [showAdultMenu, setShowAdultMenu] = useState(false);
  const [showChildrenMenu, setShowChildrenMenu] = useState(false);

  const adultMenuRef = useRef(null);
  const childrenMenuRef = useRef(null);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        adultMenuRef.current &&
        !adultMenuRef.current.contains(e.target)
      ) {
        setShowAdultMenu(false);
      }
      if (
        childrenMenuRef.current &&
        !childrenMenuRef.current.contains(e.target)
      ) {
        setShowChildrenMenu(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSubmit = () => {
    console.log({
      checkIn,
      checkOut,
      adults,
      children,
    });
  };

  return (
    <div className="w-full lg:pt-30 pb-12 lg:pb-15 bg-[url('/images/HomeHero.png')] bg-cover bg-center bg-no-repeat overflow-x-hidden">
      <Container>
        {/* Hero Content */}
        <div className="lg:w-[800px] m-auto text-center py-55 lg:py-30">
          <Star className={"justify-center"} />
          <SmollTitle
            className={"text-white py-5"}
            smollText={"Luxury hotelbest resort"}
          />
          <Heading
            className={
              "text-2xl lg:text-[55px] text-white font-gilda tracking-widest lg:tracking-letter uppercase"
            }
            text={"THE PERFECT BASE FOR YOU"}
            as={"h1"}
          />
        </div>

        <Link href={"/roomes"}>
          <Button
            className={
              "lg:px-8 lg:py-2 border border-white hover:bg-primary m-auto block text-white"
            }
            btnText={"ROOMS & SUITES"}
          />
        </Link>

        

        {/* Booking Section */}
        <div className="hidden xl:block ">
          <ExtraBookingForm />
        </div>
        
      </Container>
    </div>
    
  );
};

export default HomeHero;


